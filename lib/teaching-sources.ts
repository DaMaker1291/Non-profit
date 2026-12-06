// ─────────────────────────────────────────────────────────────────────────────
// SOURCES THAT TEACH THIS — a second, independent explanation of the same idea.
//
// WHY THIS EXISTS. The authored lesson is one route through a concept. A learner
// whose first route did not land needs another one, and a syllabus citation is
// not another route: a syllabus names what to learn, it does not teach it. Every
// source below is a DIRECT page on the exact concept, from a publisher that
// teaches it, and every one was opened and confirmed to return the concept's
// own content on the date in VERIFIED_AT.
//
// LINK-ONLY, BY DESIGN. OpenMind does not copy, embed or rehost any of this
// material. Each card opens the publisher's own page in a new tab. That is the
// same rule lib/source-registry.ts applies: a public page may be linked even
// when its expression cannot be ingested. The lesson above is complete without
// these links, which is why they are a second door rather than the teaching.
//
// NOT A SEARCH PAGE. A provider's search results are not a recommendation; a
// learner would still have to find the right item and judge its level. Each URL
// below is the item. The check script refuses a homepage or a search URL.
//
// THE TITLE IS THE CONCEPT, THE PROVIDER SAYS WHOSE EXPLANATION IT IS. A card
// prints the concept, the publisher, what kind of resource it is and what it
// covers, so a learner knows what will open before tapping it.
// ─────────────────────────────────────────────────────────────────────────────
import { CONCEPTS_BY_ID } from "./genome";

/** What kind of teaching the page is. A learner chooses differently between a
 *  video and a practice set, so the card says which one it is. */
export const TEACHING_SOURCE_KINDS = [
  "lesson",
  "revision-guide",
  "tutorial",
  "video",
  "reading",
  "activity",
  "article",
  "reference",
] as const;
export type TeachingSourceKind = (typeof TEACHING_SOURCE_KINDS)[number];

/** The publishers this layer is allowed to link to. One list, read by the gate. */
export const TEACHING_SOURCE_HOSTS = [
  "mathsgenie.co.uk",
  "corbettmaths.com",
  "physicsclassroom.com",
  "chemguide.co.uk",
  "bbc.co.uk",
  "openstax.org",
  "csunplugged.org",
  "developer.mozilla.org",
  "w3schools.com",
] as const;

export interface TeachingSource {
  readonly conceptId: string;
  /** The concept this page teaches. */
  readonly title: string;
  /** The publisher's own name for the page, as fetched. This is what a learner
   *  sees, because "Expanding Triple Brackets" tells them more than "Polynomials". */
  readonly pageTitle: string;
  readonly provider: string;
  /** The row in lib/source-registry.ts that records this publisher's rights. */
  readonly rightsId: string;
  readonly kind: TeachingSourceKind;
  readonly url: string;
  /** What this page teaches, in one sentence. */
  readonly teaches: string;
  /** A word the page's BODY must contain, where the concept's own title is not
   *  the word the publisher uses ("selection" for conditionals, "interest" for
   *  financial maths). The live gate reads this, so a page that keeps its title
   *  but stops teaching the concept is refused. Absent means the gate may use
   *  any significant word from the concept title. */
  readonly contentAnchor?: string;
  readonly language: "en";
  readonly access: "free";
  /** Link-only: OpenMind never copies or embeds the publisher's expression. */
  readonly linkOnly: true;
  readonly verifiedAt: string;
  readonly httpStatus: 200;
}

/** The date every URL below was fetched and returned its own concept page. */
export const TEACHING_SOURCES_VERIFIED_AT = "2026-12-03";
/** The same date, written the way a learner reads it on the card. */
export const TEACHING_SOURCES_VERIFIED_LABEL = "3 December 2026";

type ProviderKey = keyof typeof PROVIDERS;

const PROVIDERS = {
  mg: { name: "Maths Genie", kind: "lesson" as const, what: "A full GCSE lesson with worked examples and practice questions.", rightsId: "mathsgenie" },
  mgr: { name: "Maths Genie", kind: "revision-guide" as const, what: "A revision guide with worked examples and practice questions.", rightsId: "mathsgenie" },
  bbc: { name: "BBC Bitesize", kind: "revision-guide" as const, what: "A revision guide with explanations, diagrams and a quiz.", rightsId: "bbc-bitesize" },
  pc: { name: "The Physics Classroom", kind: "tutorial" as const, what: "A tutorial with diagrams and worked examples.", rightsId: "physicsclassroom" },
  cg: { name: "Chemguide", kind: "tutorial" as const, what: "A chemistry explanation with worked examples.", rightsId: "chemguide" },
  os: { name: "OpenStax", kind: "reading" as const, what: "A free textbook section with worked examples.", rightsId: "openstax" },
  corbett: { name: "Corbettmaths", kind: "video" as const, what: "A video walkthrough of the method.", rightsId: "corbettmaths" },
  csu: { name: "CS Unplugged", kind: "activity" as const, what: "Classroom activities that teach the idea without a computer.", rightsId: "cs-unplugged" },
  mdn: { name: "MDN Web Docs", kind: "article" as const, what: "A guide to how the web works, from request to response.", rightsId: "mdn" },
  w3: { name: "W3Schools", kind: "reference" as const, what: "A short reference lesson with runnable examples.", rightsId: "w3schools" },

} as const;

/** concept id / provider / direct URL. One row per concept, so the coverage is
 *  countable rather than assembled from several partial tables. */
type Row = readonly [
  conceptId: string,
  provider: ProviderKey,
  url: string,
  pageTitle: string,
  contentAnchor?: string,
];

const ROWS: readonly Row[] = [
  ["acids-bases", "bbc", "https://www.bbc.co.uk/bitesize/articles/zn49s82", "What are acids, bases and salts in GCSE Chemistry? - BBC Bitesize"],
  ["addition", "mgr", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-1-addition-and-subtraction/revision-guides", "Addition and Subtraction - Edexcel GCSE Maths Revision Guide | MathsGenie"],
  ["ai-basics", "os", "https://openstax.org/books/principles-data-science/pages/6-1-what-is-machine-learning", "6.1 What Is Machine Learning? - Principles of Data Science | OpenStax"],
  ["algebra-expand", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-8-expanding-and-factorising/lessons", "Expanding and Factorising - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["algebra-expressions", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-6-simplifying-algebra/lessons", "Simplifying Algebra - Edexcel GCSE Maths Lesson | MathsGenie", "algebra"],
  ["algebraic-fractions", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-6-algebraic-fractions/lessons", "Algebraic Fractions - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["algorithms-search", "bbc", "https://www.bbc.co.uk/bitesize/guides/zjdkw6f/revision/2", "Binary search - Searching and sorting algorithms - Cambridge OCR - GCSE Computer Science Revision - Cambridge OCR - BBC Bitesize"],
  ["algorithms-sort", "bbc", "https://www.bbc.co.uk/bitesize/guides/zjdkw6f/revision/4", "Standard sorting algorithms - Searching and sorting algorithms - Cambridge OCR - GCSE Computer Science Revision - Cambridge OCR - BBC Bitesize"],
  ["analysis-tests", "bbc", "https://www.bbc.co.uk/bitesize/articles/zm42b7h", "What is chemical analysis in GCSE Chemistry? - BBC Bitesize"],
  ["angles-lines", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/lessons", "Angles - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["area-perimeter", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-11-area-and-perimeter/lessons", "Area and Perimeter - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["astrophysics", "bbc", "https://www.bbc.co.uk/bitesize/articles/zth2vj6", "Stars and the Universe - IGCSE Physics - BBC Bitesize"],
  ["atoms-elements", "bbc", "https://www.bbc.co.uk/bitesize/articles/z4mx7yc", "Atomic Structure and Writing Formulae - BBC Bitesize"],
  ["atoms-nucleus", "cg", "https://www.chemguide.co.uk/14to16/atoms/nucleus.html", "subatomic particles, the nucleus and isotopes"],
  ["averages", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-14-averages/lessons", "Averages - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["bearings", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-16-bearings/lessons", "Bearings - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["binary-data", "csu", "https://www.csunplugged.org/en/topics/binary-numbers", "Binary numbers - CS Unplugged"],
  ["binomial", "os", "https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-6-binomial-theorem", "13.6 Binomial Theorem - Algebra and Trigonometry 2e | OpenStax"],
  ["biodiversity", "bbc", "https://www.bbc.co.uk/bitesize/articles/zwb3f82", "Biodiversity, extinction and gene pools - Ecosystems and habitats - KS3 Biology - BBC Bitesize"],
  ["bounds", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-2-bounds/lessons", "Bounds - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["breathing-gas", "bbc", "https://www.bbc.co.uk/bitesize/guides/zyptv9q/revision/4", "The human gas exchange system - Animal organisation - gaseous exchange systems - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["calculus-diff", "os", "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative", "3.1 Defining the Derivative - Calculus Volume 1 | OpenStax"],
  ["calculus-int", "os", "https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas", "5.1 Approximating Areas - Calculus Volume 1 | OpenStax", "area"],
  ["cells", "bbc", "https://www.bbc.co.uk/bitesize/articles/zkm7wnb", "What are plant and animal cells? - BBC Bitesize"],
  ["cells", "bbc", "https://www.bbc.co.uk/bitesize/articles/zmgxg2p", "What roles do cells and specialisation play in GCSE Biology? - BBC Bitesize"],
  ["circle-area-arc", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-17-sector-areas-and-arc-lengths/lessons", "Sector Areas and Arc Lengths - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["circle-geometry-adv", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-8-proof-of-the-circle-theorems/lessons", "Proof of the Circle Theorems - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["circle-theorems", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-10-circle-theorems/lessons", "Circle Theorems - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["circulation", "bbc", "https://www.bbc.co.uk/bitesize/guides/zsncsrd/revision/1", "The circulatory system - Animal organisation - transport systems - AQA - GCSE Combined Science Revision - AQA Trilogy - BBC Bitesize"],
  ["completing-square", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-4-completing-the-square/lessons", "Completing the Square - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["complexity", "bbc", "https://www.bbc.co.uk/bitesize/guides/zjddqhv/revision/7", "Efficiency of algorithms - Fundamentals of algorithms - AQA - GCSE Computer Science Revision - AQA - BBC Bitesize", "algorithm"],
  ["compounds-mixtures", "bbc", "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3", "Elements, compounds and mixtures - BBC Bitesize"],
  ["conditionals", "bbc", "https://www.bbc.co.uk/bitesize/guides/zvc48mn/revision/4", "Selection - Programming constructs - Eduqas - GCSE Computer Science Revision - Eduqas - BBC Bitesize", "selection"],
  ["coordinates", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-12-coordinates/lessons", "Coordinates - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["covalent-bonding", "cg", "https://www.chemguide.co.uk/atoms/bonding/covalent.html", "covalent bonding - single bonds"],
  ["cybersecurity", "bbc", "https://www.bbc.co.uk/bitesize/guides/znnny4j/revision/6", "Methods to detect & prevent cyber security threats - Fundamentals of cyber security - AQA - GCSE Computer Science Revision - AQA - BBC Bitesize", "security"],
  ["data-charts", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-15-bar-charts/lessons", "Bar Charts - Edexcel GCSE Maths Lesson | MathsGenie", "bar"],
  ["data-charts", "bbc", "https://www.bbc.co.uk/bitesize/articles/z7cx7yc", "Representing data - BBC Bitesize"],
  ["databases-sql", "bbc", "https://www.bbc.co.uk/bitesize/guides/zsfky4j/revision/1", "What is a database? - Database applications - CCEA - GCSE Digital Technology (CCEA) Revision - BBC Bitesize"],
  ["databases-sql", "bbc", "https://www.bbc.co.uk/bitesize/guides/zsfky4j/revision/5", "Searching a database - Database applications - CCEA - GCSE Digital Technology (CCEA) Revision - BBC Bitesize"],
  ["decimals", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-5-fractions-decimals-and-percentages/lessons", "Fractions, Decimals and Percentages - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["dictionaries", "w3", "https://www.w3schools.com/python/python_dictionaries.asp", "Python Dictionaries"],
  ["diffusion", "bbc", "https://www.bbc.co.uk/bitesize/articles/zjcxg2p", "What is diffusion in GCSE Biology? - BBC Bitesize"],
  ["digestion", "bbc", "https://www.bbc.co.uk/bitesize/articles/zr84g7h", "Digestion - BBC Bitesize"],
  ["division", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-2-multiplication-and-division/lessons", "Multiplication and Division - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["ecosystems", "bbc", "https://www.bbc.co.uk/bitesize/articles/zjh4r2p", "Food chains and webs - Ecosystems and habitats - KS3 Biology – BBC Bitesize"],
  ["electricity-circuits", "pc", "https://www.physicsclassroom.com/tutorial/electric-circuits", "Physics Tutorial - Electric Circuits"],
  ["electrolysis", "cg", "https://www.chemguide.co.uk/inorganic/electrolysis/melts.html", "Introducing electrolysis via the electrolysis of molten compounds"],
  ["electron-shells", "bbc", "https://www.bbc.co.uk/bitesize/guides/z8hn8mn/revision/3", "Electron arrangements - Periodic table - Cambridge OCR Gateway - GCSE Chemistry (Single Science) Revision - Cambridge OCR Gateway - BBC Bitesize"],
  ["em-induction", "pc", "https://www.physicsclassroom.com/tutorial/electromagnetic-induction/flux-and-faradays-law/electromagnetic-induction", "Physics Tutorial - Electromagnetic Induction - Flux and Faraday’s Law - Electromagnetic Induction"],
  ["energy-changes", "cg", "https://www.chemguide.co.uk/physical/energetics/basic.html", "chemical energetics - an introduction"],
  ["energy-conservation", "os", "https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy", "7.6 Conservation of Energy - College Physics 2e | OpenStax"],
  ["enzymes", "bbc", "https://www.bbc.co.uk/bitesize/articles/zk473qt", "What is the role of enzymes in GCSE Biology? - BBC Bitesize"],
  ["equations-stoich", "cg", "https://www.chemguide.co.uk/14to16/equations/equations.html", "How to write equations for simple reactions"],
  ["equilibria", "cg", "https://www.chemguide.co.uk/physical/equilibria/introduction.html", "an introduction to chemical equilibria"],
  ["evolution", "bbc", "https://www.bbc.co.uk/bitesize/guides/zcqbdxs/revision/1", "Principles of evolution by natural selection - Evolution - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["factors-primes", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm/lessons", "Prime Factors, HCF and LCM - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["financial-maths", "bbc", "https://www.bbc.co.uk/bitesize/articles/zvdhkhv", "Repeated percentage change, interest and exponential change - BBC Bitesize", "interest"],
  ["financial-maths", "os", "https://openstax.org/books/contemporary-mathematics/pages/6-8-the-basics-of-loans", "6.8 The Basics of Loans - Contemporary Mathematics | OpenStax", "loan"],
  ["forces-basics", "pc", "https://www.physicsclassroom.com/class/newtlaws/Lesson-2/Types-of-Forces", "Physics Tutorial - Newton's Laws - Forces and Its Representation - Types of Forces"],
  ["fraction-ops", "mgr", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-2-fractions/revision-guides", "Fractions - Edexcel GCSE Maths Revision Guide | MathsGenie"],
  ["fractions", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-5-writing-simplifying-and-ordering-fractions/lessons", "Writing, Simplifying and Ordering Fractions - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["functions", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-9-inverse-and-composite-functions/lessons", "Inverse and Composite Functions - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["functions-code", "bbc", "https://www.bbc.co.uk/bitesize/guides/zs3qrwx/revision/10", "Functions and procedures - Programming constructs - CCEA - GCSE Digital Technology (CCEA) Revision - BBC Bitesize"],
  ["genetics", "bbc", "https://www.bbc.co.uk/bitesize/guides/zg8f4qt/revision/1", "Genetic inheritance - Genetic inheritance - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["gravity-fields", "pc", "https://www.physicsclassroom.com/tutorial/circular-and-satellite-motion/universal-gravitation/newtons-law-of-universal-gravitation", "Physics Tutorial - Circular and Satellite Motion - Universal Gravitation - Newton's Law of Universal Gravitation"],
  ["growth-decay", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-1-compound-interest-and-depreciation/lessons", "Compound Interest and Depreciation - Edexcel GCSE Maths Lesson | MathsGenie", "compound"],
  ["hormones", "bbc", "https://www.bbc.co.uk/bitesize/guides/z8t47p3/revision/1", "Hormones and nerves - Coordination and control - The human endocrine system - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["immune-health", "bbc", "https://www.bbc.co.uk/bitesize/guides/zxr7ng8/revision/9", "The immune system in defence against disease - Communicable diseases - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["indices-intro", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-2-indices/lessons", "Indices - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["inequalities", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-5-inequalities/lessons", "Inequalities - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["ionic-bonding", "cg", "https://www.chemguide.co.uk/atoms/bonding/ionic.html", "ionic (electrovalent) bonding"],
  ["iteration", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-10-iteration/lessons", "Iteration - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["kinematics", "pc", "https://www.physicsclassroom.com/tutorial/1d-kinematics", "Physics Tutorial - 1D Kinematics", "motion"],
  ["light-optics", "pc", "https://www.physicsclassroom.com/class/refln/Lesson-1/The-Law-of-Reflection", "Physics Tutorial - Reflection and Mirrors - Reflection - The Law of Reflection"],
  ["light-optics", "pc", "https://www.physicsclassroom.com/class/refrn/Lesson-1/Boundary-Behavior", "Physics Tutorial - Refraction and Lenses - Refraction - Boundary Behavior"],
  ["linear-equations", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-14-solving-equations/lessons", "Solving Equations - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["lists-arrays", "bbc", "https://www.bbc.co.uk/bitesize/guides/zfnny4j/revision/5", "Data structures - arrays - Programming languages - AQA - GCSE Computer Science Revision - AQA - BBC Bitesize"],
  ["loci-constructions", "bbc", "https://www.bbc.co.uk/bitesize/articles/zj7hdnb", "What are loci? - BBC Bitesize", "loci"],
  ["logic-maths", "os", "https://openstax.org/books/contemporary-mathematics/pages/2-1-statements-and-quantifiers", "2.1 Statements and Quantifiers - Contemporary Mathematics | OpenStax"],
  ["logs", "os", "https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-3-logarithmic-functions", "6.3 Logarithmic Functions - Algebra and Trigonometry 2e | OpenStax"],
  ["loops", "bbc", "https://www.bbc.co.uk/bitesize/guides/z3khpv4/revision/1", "Iteration - Iteration in programming - KS3 Computer Science Revision - BBC Bitesize"],
  ["magnetism", "pc", "https://www.physicsclassroom.com/tutorial/magnetic-fields-and-electromagnetism/magnetism/magnetic-fields", "Physics Tutorial - Magnetic Fields and Electromagnetism - Magnetism - Magnetic Fields"],
  ["matrices-intro", "os", "https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations", "7.5 Matrices and Matrix Operations - College Algebra 2e | OpenStax"],
  ["matrices-intro", "os", "https://openstax.org/books/college-algebra-2e/pages/7-7-solving-systems-with-inverses", "7.7 Solving Systems with Inverses - College Algebra 2e | OpenStax"],
  ["metallic-bonding", "cg", "https://www.chemguide.co.uk/atoms/bonding/metallic.html", "metallic bonding"],
  ["microscopy", "bbc", "https://www.bbc.co.uk/bitesize/articles/zmmfdnb", "What is microscopy, size and magnification in GCSE Biology? - BBC Bitesize", "microscope"],
  ["mixture-problems", "os", "https://openstax.org/books/college-algebra-2e/pages/2-3-models-and-applications", "2.3 Models and Applications - College Algebra 2e | OpenStax"],
  ["moles-calcs", "cg", "https://www.chemguide.co.uk/14to16/calculations/moles.html", "moles"],
  ["momentum", "pc", "https://www.physicsclassroom.com/tutorial/momentum-collisions-and-explosions/impulse-momentum-change/momentum", "Physics Tutorial - Momentum, Collisions and Explosions - Impulse-Momentum Change - Momentum"],
  ["motion-graphs", "pc", "https://www.physicsclassroom.com/tutorial/1d-kinematics/position-time-graphs", "Physics Tutorial - 1D Kinematics - Position Time Graphs"],
  ["multiplication", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-2-multiplication-and-division/lessons", "Multiplication and Division - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["negatives", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-8-negative-numbers/lessons", "Negative Numbers - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["nervous-system", "bbc", "https://www.bbc.co.uk/bitesize/articles/zs2fwsg", "What is the role of the nervous system in GCSE Biology? - BBC Bitesize"],
  ["networks", "bbc", "https://www.bbc.co.uk/bitesize/guides/zc6rcdm/revision/1", "What is a network? - Introduction to networks - KS3 Computer Science Revision - BBC Bitesize"],
  ["newton-laws", "pc", "https://www.physicsclassroom.com/tutorial/newtons-laws", "Physics Tutorial - Newton's Laws"],
  ["number-bases", "csu", "https://www.csunplugged.org/en/topics/binary-numbers", "Binary numbers - CS Unplugged"],
  ["order-ops", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-10-bidmas/lessons", "BIDMAS - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["organic-intro", "cg", "https://www.chemguide.co.uk/organicprops/alkanes/background.html", "an introduction to alkanes and cycloalkanes"],
  ["percentages", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-7-percentages/lessons", "Percentages - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["periodic-table", "bbc", "https://www.bbc.co.uk/bitesize/articles/zf4pp4j", "The modern periodic table - BBC Bitesize"],
  ["photosynthesis", "bbc", "https://www.bbc.co.uk/bitesize/guides/zg8nrwx/revision/1", "Photosynthesis - Photosynthesis - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["place-value", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-6-place-value/lessons", "Place Value - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["polynomials", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-5-expanding-triple-brackets/lessons", "Expanding Triple Brackets - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["polynomials", "bbc", "https://www.bbc.co.uk/bitesize/articles/zdtdh4j", "How to factorise an expression - GCSE Maths Revision - BBC Bitesize"],
  ["polynomials", "os", "https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions", "5.5 Zeros of Polynomial Functions - College Algebra 2e | OpenStax"],
  ["pressure-fluids", "pc", "https://www.physicsclassroom.com/tutorial/fluids/pressure/pressure-in-a-fluid", "Physics Tutorial - Fluids - Pressure - Pressure in a Fluid"],
  ["probability-basics", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-12-probability/lessons", "Probability - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["proof", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-3-proof/lessons", "Proof - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["proportion", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-2-direct-and-inverse-proportion/lessons", "Direct and Inverse Proportion - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["proportional-graphs", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-3-direct-and-inverse-proportion/lessons", "Direct and Inverse Proportion - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["pythagoras", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-9-pythagoras/lessons", "Pythagoras - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["quadratic-graphs", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-9-drawing-quadratic-graphs/lessons", "Drawing Quadratic Graphs - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["quadratics", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-8-solving-quadratics/lessons", "Solving Quadratics - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["radioactivity", "bbc", "https://www.bbc.co.uk/bitesize/guides/z3tb8mn/revision/2", "Nuclear radiation - Radioactive decay - AQA - GCSE Physics (Single Science) Revision - AQA - BBC Bitesize", "radiation"],
  ["rates-reaction", "cg", "https://www.chemguide.co.uk/physical/basicrates/introduction.html", "An introduction to the collision theory in rates of reaction"],
  ["ratio", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-5-ratio/lessons", "Ratio - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["recursion", "w3", "https://www.w3schools.com/python/python_recursion.asp", "Python Recursion"],
  ["respiration", "bbc", "https://www.bbc.co.uk/bitesize/guides/zcjy97h/revision/1", "Cellular respiration - Respiration - AQA - GCSE Biology (Single Science) Revision - AQA - BBC Bitesize"],
  ["rounding", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-7-rounding/lessons", "Rounding - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["scatter-correlation", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-20-scatter-graphs/lessons", "Scatter Graphs - Edexcel GCSE Maths Lesson | MathsGenie", "scatter"],
  ["sequences", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-7-sequences-nth-term/lessons", "Sequences (Nth Term) - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["sets-venn", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-23-venn-diagrams/lessons", "Venn Diagrams - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["sim-equations-quad", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-1-quadratic-simultaneous-equations/lessons", "Quadratic Simultaneous Equations - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["simultaneous", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-11-simultaneous-equations/lessons", "Simultaneous Equations - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["sound-acoustics", "pc", "https://www.physicsclassroom.com/class/sound/Lesson-1/Sound-is-a-Pressure-Wave", "Physics Tutorial - Sound Waves - Nature of Sound Waves - Sound is a Pressure Wave"],
  ["standard-form", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-4-standard-form/lessons", "Standard Form - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["statistics-data", "bbc", "https://www.bbc.co.uk/bitesize/articles/z7cx7yc", "Representing data - BBC Bitesize"],
  ["statistics-data", "w3", "https://www.w3schools.com/python/module_statistics.asp", "Python statistics Module"],
  ["statistics-data", "w3", "https://www.w3schools.com/python/pandas/pandas_intro.asp", "Pandas Introduction"],
  ["straight-lines", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-15-equation-of-a-line/lessons", "Equation of a Line - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["subtraction", "mgr", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-1-addition-and-subtraction/revision-guides", "Addition and Subtraction - Edexcel GCSE Maths Revision Guide | MathsGenie"],
  ["surds", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-1-surds/lessons", "Surds - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["thermal-physics", "pc", "https://www.physicsclassroom.com/tutorial/thermal-physics/heat-and-temperature/what-is-heat", "Physics Tutorial - Thermal Physics - Heat and Temperature - What is Heat?"],
  ["transformations", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-17-transformations/lessons", "Transformations - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["tree-diagrams", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-22-probability-trees/lessons", "Probability Trees - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["trig-identity", "bbc", "https://www.bbc.co.uk/bitesize/guides/zyxv6yc/revision/2", "Trigonometric identities - Working with trigonometric relationships in degrees - National 5 Maths Revision - BBC Bitesize", "identities"],
  ["trig-ratios", "bbc", "https://www.bbc.co.uk/bitesize/articles/zyjtfdm", "Introduction to trigonometry for right-angled triangles - KS3 Maths - BBC Bitesize", "ratios"],
  ["trig-rule", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-12-the-sine-rule/lessons", "The Sine Rule - Edexcel GCSE Maths Lesson | MathsGenie"],
  ["variables", "bbc", "https://www.bbc.co.uk/bitesize/guides/zwmbgk7/revision/2", "Variables - Programming basics - KS3 Computer Science Revision - BBC Bitesize"],
  ["vectors", "bbc", "https://www.bbc.co.uk/bitesize/articles/z26f7v4", "What is a vector? - BBC Bitesize", "vector"],
  ["volume", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-13-volume-of-a-prism/lessons", "Volume of a Prism - Edexcel GCSE Maths Lesson | MathsGenie", "prism"],
  ["volume", "mg", "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-16-spheres-and-cones/lessons", "Spheres and Cones - Edexcel GCSE Maths Lesson | MathsGenie", "sphere"],
  ["waves-basics", "pc", "https://www.physicsclassroom.com/class/waves/Lesson-1/What-is-a-Wave", "Physics Tutorial - Vibrations and Waves - Nature of a Wave - What is a Wave?"],
  ["web-stack", "mdn", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works", "How the web works - Learn web development | MDN"],
  ["what-is-code", "bbc", "https://www.bbc.co.uk/bitesize/guides/zts8d2p/revision/2", "What is a program? - Introduction to programming - KS3 Computer Science Revision - BBC Bitesize"],
  ["work-power", "pc", "https://www.physicsclassroom.com/class/energy/Lesson-1/Power", "Physics Tutorial - Work and Energy - Forms of Energy - Power"],
];

/** THE SCOPE OF A PARTIAL PAGE. Most rows are the concept's whole page; a few
 *  are one part of a concept that a single page cannot cover (reflection but
 *  not refraction, prisms but not spheres, bar charts but not pie charts). The
 *  card must say which part, or "For Volume: a full GCSE lesson" is a claim the
 *  page does not meet. The key is concept + URL so the same URL can carry a
 *  different note under a different concept. */
const COVERAGE_NOTES: Record<string, string> = {
  "financial-maths|https://www.bbc.co.uk/bitesize/articles/zvdhkhv":
    "Simple and compound interest, repeated percentage change and depreciation.",
  "financial-maths|https://openstax.org/books/contemporary-mathematics/pages/6-8-the-basics-of-loans":
    "Loan payments, amortization tables, fees and the total cost of borrowing.",
  "light-optics|https://www.physicsclassroom.com/class/refln/Lesson-1/The-Law-of-Reflection":
    "The law of reflection: the angle of incidence equals the angle of reflection.",
  "light-optics|https://www.physicsclassroom.com/class/refrn/Lesson-1/Boundary-Behavior":
    "Why light bends at a boundary: a change of speed, with the ray bending toward the normal when it slows.",
  "volume|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-13-volume-of-a-prism/lessons":
    "A prism repeats the same cross-section along its length; volume is cross-section area times length.",
  "volume|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-16-spheres-and-cones/lessons":
    "Volume and surface area of cones, spheres and hemispheres.",
  "data-charts|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-15-bar-charts/lessons":
    "Bar charts compare amounts across categories; each category gets a bar and a taller bar means a larger value.",
  "data-charts|https://www.bbc.co.uk/bitesize/articles/z7cx7yc":
    "Bar charts, line graphs, pictograms, pie charts, frequency diagrams and scatter diagrams.",
  "what-is-code|https://www.bbc.co.uk/bitesize/guides/zts8d2p/revision/2":
    "What a program is, why instructions must be precise, and how a computer executes them.",
  "variables|https://www.bbc.co.uk/bitesize/guides/zwmbgk7/revision/2":
    "Variables as named stores, assignment, and the difference between numbers, strings and booleans.",
  "conditionals|https://www.bbc.co.uk/bitesize/guides/zvc48mn/revision/4":
    "Selection with if, elif and else, boolean conditions, and how one branch is chosen.",
  "loops|https://www.bbc.co.uk/bitesize/guides/z3khpv4/revision/1":
    "Iteration: for loops over a known collection, while loops, and avoiding an infinite loop.",
  "lists-arrays|https://www.bbc.co.uk/bitesize/guides/zfnny4j/revision/5":
    "Arrays: indexed access from 0, ordering, and using a list of lists for a grid.",
  "functions-code|https://www.bbc.co.uk/bitesize/guides/zs3qrwx/revision/10":
    "Functions and procedures, parameters, return values and reuse of a named block.",
  "dictionaries|https://www.w3schools.com/python/python_dictionaries.asp":
    "Dictionary keys and values, lookup, update, removal and membership tests, each shown in a runnable example.",
  "algorithms-search|https://www.bbc.co.uk/bitesize/guides/zjdkw6f/revision/2":
    "Binary search on a sorted list, including how each comparison halves the remaining range.",
  "algorithms-sort|https://www.bbc.co.uk/bitesize/guides/zjdkw6f/revision/4":
    "Bubble sort and merge sort, with the different growth in work as the list gets larger.",
  "recursion|https://www.w3schools.com/python/python_recursion.asp":
    "A recursive function, its base case, and how the call stack unwinds, with a runnable example.",
  "complexity|https://www.bbc.co.uk/bitesize/guides/zjddqhv/revision/7":
    "How the efficiency of an algorithm is measured as the input size grows.",
  "binary-data|https://www.csunplugged.org/en/topics/binary-numbers":
    "Binary numbers, place value in base two, and converting between binary and denary.",
  "networks|https://www.bbc.co.uk/bitesize/guides/zc6rcdm/revision/1":
    "What a network is, and the roles of clients, servers and the connections between them.",
  "cybersecurity|https://www.bbc.co.uk/bitesize/guides/znnny4j/revision/6":
    "Phishing, malware and brute force, with the defence that matches each kind of threat.",
  "databases-sql|https://www.bbc.co.uk/bitesize/guides/zsfky4j/revision/1":
    "What a database is: tables, records, fields and the key that identifies a row.",
  "databases-sql|https://www.bbc.co.uk/bitesize/guides/zsfky4j/revision/5":
    "Searching a database with a query, selecting fields and filtering records.",
  "web-stack|https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works":
    "The journey from a URL through DNS and an HTTP request to the page the browser renders.",
  "ai-basics|https://openstax.org/books/principles-data-science/pages/6-1-what-is-machine-learning":
    "What machine learning is, how a model learns from examples, and where it is used.",
  "statistics-data|https://www.bbc.co.uk/bitesize/articles/z7cx7yc":
    "Representing data with tables, charts and graphs, and choosing a display for the question.",
  "statistics-data|https://www.w3schools.com/python/module_statistics.asp":
    "Mean, median, mode and spread calculated with Python's statistics module.",
  "statistics-data|https://www.w3schools.com/python/pandas/pandas_intro.asp":
    "Loading and inspecting tabular data with pandas, including rows, columns and summaries.",
  "microscopy|https://www.bbc.co.uk/bitesize/articles/zmmfdnb":
    "Using a light microscope, calculating magnification, and why resolution is separate from magnification.",
  "enzymes|https://www.bbc.co.uk/bitesize/articles/zk473qt":
    "Enzyme active sites, the effect of temperature and pH, and what denaturation does to the site.",
  "digestion|https://www.bbc.co.uk/bitesize/articles/zr84g7h":
    "Mechanical and chemical digestion, the enzymes for each food group, bile and absorption in the villi.",
  "circulation|https://www.bbc.co.uk/bitesize/guides/zsncsrd/revision/1":
    "The double circulatory system, the heart's chambers, and how arteries, veins and capillaries differ.",
  "breathing-gas|https://www.bbc.co.uk/bitesize/guides/zyptv9q/revision/4":
    "The gas exchange system, alveoli, and diffusion of oxygen and carbon dioxide down their gradients.",
  "diffusion|https://www.bbc.co.uk/bitesize/articles/zjcxg2p":
    "Diffusion, osmosis and active transport, and the concentration gradient that drives each one.",
  "respiration|https://www.bbc.co.uk/bitesize/guides/zcjy97h/revision/1":
    "Aerobic and anaerobic respiration, the energy released, and the oxygen debt after exercise.",
  "nervous-system|https://www.bbc.co.uk/bitesize/articles/zs2fwsg":
    "Receptors, sensory and motor neurones, synapses, and the reflex arc that bypasses a decision.",
  "hormones|https://www.bbc.co.uk/bitesize/guides/z8t47p3/revision/1":
    "Endocrine glands, hormones in the blood, negative feedback and the control of blood glucose.",
  "genetics|https://www.bbc.co.uk/bitesize/guides/zg8f4qt/revision/1":
    "DNA, genes, alleles, dominant and recessive inheritance, and using a Punnett square.",
  "evolution|https://www.bbc.co.uk/bitesize/guides/zcqbdxs/revision/1":
    "Variation, natural selection and evolution, including the selection of antibiotic resistance.",
  "ecosystems|https://www.bbc.co.uk/bitesize/articles/zjh4r2p":
    "Food chains and webs, energy transfer between trophic levels, and the cycling of nutrients.",
  "biodiversity|https://www.bbc.co.uk/bitesize/articles/zwb3f82":
    "Species, genetic and ecosystem diversity, the human pressures on them, and conservation methods.",
  "immune-health|https://www.bbc.co.uk/bitesize/guides/zxr7ng8/revision/9":
    "Pathogens, the body's barriers, phagocytes, antibodies, memory cells and how vaccines work.",
  "acids-bases|https://www.bbc.co.uk/bitesize/articles/zn49s82":
    "Acid and base definitions, the pH scale, neutralisation and the salts formed, with the hydrogen and carbon-dioxide tests.",
  "addition|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-1-addition-and-subtraction/revision-guides":
    "Column addition, carrying between place-value columns, and checking a sum by estimating first.",
  "algebra-expand|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-8-expanding-and-factorising/lessons":
    "Expanding 3(x + 2) by multiplying both terms, then reversing the process by taking out a common factor.",
  "algebra-expressions|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-6-simplifying-algebra/lessons":
    "Collecting like terms, multiplying terms, substituting values and simplifying expressions.",
  "algebraic-fractions|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-6-algebraic-fractions/lessons":
    "Simplifying algebraic fractions, then adding, subtracting, multiplying and dividing them.",
  "analysis-tests|https://www.bbc.co.uk/bitesize/articles/zm42b7h":
    "Flame tests and gas tests used to identify substances and check purity.",
  "angles-lines|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/lessons":
    "Angle facts on straight lines, around a point, in triangles and between parallel lines, with reasons.",
  "area-perimeter|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-11-area-and-perimeter/lessons":
    "Perimeter and area of rectangles, triangles, parallelograms and compound shapes, with unit conversion.",
  "astrophysics|https://www.bbc.co.uk/bitesize/articles/zth2vj6":
    "The life cycle of stars, the expanding universe and the evidence for the Big Bang.",
  "atoms-elements|https://www.bbc.co.uk/bitesize/articles/z4mx7yc":
    "Atoms, elements, compounds and mixtures, and writing chemical formulae from names and symbols.",
  "atoms-nucleus|https://www.chemguide.co.uk/14to16/atoms/nucleus.html":
    "Subatomic particles, atomic number and mass number, the nucleus and isotopes.",
  "averages|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-14-averages/lessons":
    "Mean, median, mode and range, including averages from frequency tables.",
  "bearings|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-16-bearings/lessons":
    "Measuring and drawing bearings, and using three-figure bearings in scale diagrams.",
  "binomial|https://openstax.org/books/algebra-and-trigonometry-2e/pages/13-6-binomial-theorem":
    "The binomial theorem, Pascal's triangle and expanding (a + b)^n.",
  "bounds|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-2-bounds/lessons":
    "Upper and lower bounds, rounding to a given accuracy, and calculating with bounds.",
  "calculus-diff|https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative":
    "The derivative as a limit, tangent slopes and the notation dy/dx.",
  "calculus-int|https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas":
    "Approximating the area under a curve with rectangles and the definite integral.",
  "cells|https://www.bbc.co.uk/bitesize/articles/zkm7wnb":
    "The structures shared by plant and animal cells, including nucleus, cytoplasm, membrane, mitochondria and chloroplasts.",
  "cells|https://www.bbc.co.uk/bitesize/articles/zmgxg2p":
    "Cell specialisation: how sperm, nerve, muscle and root hair cells are adapted to their jobs.",
  "circle-area-arc|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-17-sector-areas-and-arc-lengths/lessons":
    "Area of a sector and length of an arc, using fractions of the whole circle.",
  "circle-geometry-adv|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-8-proof-of-the-circle-theorems/lessons":
    "Proofs of the circle theorems, including angle at the centre and cyclic quadrilaterals.",
  "circle-theorems|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-10-circle-theorems/lessons":
    "The circle theorems: angle at the centre, semicircle, cyclic quadrilateral and tangent-radius.",
  "completing-square|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-4-completing-the-square/lessons":
    "Completing the square to solve a quadratic and to find its turning point.",
  "compounds-mixtures|https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zngddp3":
    "Elements, compounds and mixtures, and how their particles differ and can be separated.",
  "coordinates|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-12-coordinates/lessons":
    "Plotting and reading coordinates in four quadrants, and finding midpoints.",
  "covalent-bonding|https://www.chemguide.co.uk/atoms/bonding/covalent.html":
    "Covalent bonding: shared electron pairs, dot-and-cross diagrams and simple molecules.",
  "decimals|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-5-fractions-decimals-and-percentages/lessons":
    "Decimal place value, ordering decimals and converting between fractions, decimals and percentages.",
  "division|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-2-multiplication-and-division/lessons":
    "Short and long division, remainders and dividing by a two-digit number.",
  "electricity-circuits|https://www.physicsclassroom.com/tutorial/electric-circuits":
    "Current, potential difference, resistance and series and parallel circuits.",
  "electrolysis|https://www.chemguide.co.uk/inorganic/electrolysis/melts.html":
    "Electrolysis of molten compounds, the ions at each electrode and the products formed.",
  "electron-shells|https://www.bbc.co.uk/bitesize/guides/z8hn8mn/revision/3":
    "Electron arrangements and how they relate to group number and period.",
  "em-induction|https://www.physicsclassroom.com/tutorial/electromagnetic-induction/flux-and-faradays-law/electromagnetic-induction":
    "Magnetic flux, Faraday's law and the direction of an induced current.",
  "energy-changes|https://www.chemguide.co.uk/physical/energetics/basic.html":
    "Exothermic and endothermic reactions, bond breaking and bond making, and energy level diagrams.",
  "energy-conservation|https://openstax.org/books/college-physics-2e/pages/7-6-conservation-of-energy":
    "Conservation of mechanical energy and the transfer between kinetic and potential energy.",
  "equations-stoich|https://www.chemguide.co.uk/14to16/equations/equations.html":
    "Writing and balancing symbol equations, state symbols and the conventions for simple reactions.",
  "equilibria|https://www.chemguide.co.uk/physical/equilibria/introduction.html":
    "Reversible reactions, dynamic equilibrium and Le Chatelier's principle.",
  "factors-primes|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm/lessons":
    "Prime factor decomposition, highest common factor and lowest common multiple.",
  "forces-basics|https://www.physicsclassroom.com/class/newtlaws/Lesson-2/Types-of-Forces":
    "Contact and non-contact forces, free-body diagrams and resultant forces.",
  "fraction-ops|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-2-fractions/revision-guides":
    "Adding, subtracting, multiplying and dividing fractions, including mixed numbers.",
  "fractions|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-5-writing-simplifying-and-ordering-fractions/lessons":
    "Writing, simplifying, ordering and comparing fractions, including mixed numbers.",
  "functions|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-9-inverse-and-composite-functions/lessons":
    "Inverse and composite functions, including function notation and finding f⁻¹(x).",
  "gravity-fields|https://www.physicsclassroom.com/tutorial/circular-and-satellite-motion/universal-gravitation/newtons-law-of-universal-gravitation":
    "Newton's law of universal gravitation, gravitational field strength and satellite motion.",
  "growth-decay|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-1-compound-interest-and-depreciation/lessons":
    "Compound interest, depreciation and exponential growth and decay.",
  "indices-intro|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-2-indices/lessons":
    "The laws of indices for multiplying, dividing and raising powers.",
  "inequalities|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-5-inequalities/lessons":
    "Solving and graphing linear inequalities, including negative coefficients.",
  "ionic-bonding|https://www.chemguide.co.uk/atoms/bonding/ionic.html":
    "Ionic bonding: electron transfer, ion formation and giant ionic lattices.",
  "iteration|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-10-iteration/lessons":
    "Iteration and recurrence relations, including using iteration to solve an equation.",
  "kinematics|https://www.physicsclassroom.com/tutorial/1d-kinematics":
    "Distance, displacement, speed, velocity and acceleration in one dimension.",
  "linear-equations|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-14-solving-equations/lessons":
    "Solving linear equations by balancing, including unknowns on both sides.",
  "loci-constructions|https://www.bbc.co.uk/bitesize/articles/zj7hdnb":
    "Loci and constructions: the locus of points at a distance from a point or line.",
  "logic-maths|https://openstax.org/books/contemporary-mathematics/pages/2-1-statements-and-quantifiers":
    "Statements, quantifiers, negation and truth values in mathematical logic.",
  "logs|https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-3-logarithmic-functions":
    "Logarithmic functions, converting between log and exponential form, and log laws.",
  "magnetism|https://www.physicsclassroom.com/tutorial/magnetic-fields-and-electromagnetism/magnetism/magnetic-fields":
    "Magnetic fields, poles, field lines and the Earth's magnetic field.",
  "matrices-intro|https://openstax.org/books/college-algebra-2e/pages/7-5-matrices-and-matrix-operations":
    "Matrix addition, subtraction, scalar multiplication and multiplication, with dimension rules.",
  "matrices-intro|https://openstax.org/books/college-algebra-2e/pages/7-7-solving-systems-with-inverses":
    "Solving systems of equations with inverse matrices and augmented matrices.",
  "metallic-bonding|https://www.chemguide.co.uk/atoms/bonding/metallic.html":
    "Metallic bonding: delocalised electrons, giant lattices and why metals conduct.",
  "mixture-problems|https://openstax.org/books/college-algebra-2e/pages/2-3-models-and-applications":
    "Setting up and solving mixture and rate problems with linear equations.",
  "moles-calcs|https://www.chemguide.co.uk/14to16/calculations/moles.html":
    "The mole, molar mass and calculations linking mass, moles and particles.",
  "momentum|https://www.physicsclassroom.com/tutorial/momentum-collisions-and-explosions/impulse-momentum-change/momentum":
    "Momentum, impulse and conservation of momentum in collisions and explosions.",
  "motion-graphs|https://www.physicsclassroom.com/tutorial/1d-kinematics/position-time-graphs":
    "Position-time graphs and how their slope gives velocity.",
  "multiplication|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-2-multiplication-and-division/lessons":
    "Short and long multiplication, including multiplying by two-digit numbers.",
  "negatives|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-8-negative-numbers/lessons":
    "Adding, subtracting, multiplying and dividing negative numbers, with a number line.",
  "newton-laws|https://www.physicsclassroom.com/tutorial/newtons-laws":
    "Newton's three laws of motion, inertia, F = ma and action-reaction pairs.",
  "number-bases|https://www.csunplugged.org/en/topics/binary-numbers":
    "Binary numbers, place value in base two and converting between binary and denary.",
  "order-ops|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-10-bidmas/lessons":
    "BIDMAS: the order of operations with brackets, indices, multiplication, division, addition and subtraction.",
  "organic-intro|https://www.chemguide.co.uk/organicprops/alkanes/background.html":
    "Alkanes and cycloalkanes: their structures, naming and simple reactions.",
  "percentages|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-7-percentages/lessons":
    "Percentages of amounts, percentage change, and converting between percentages, fractions and decimals.",
  "periodic-table|https://www.bbc.co.uk/bitesize/articles/zf4pp4j":
    "The modern periodic table: groups, periods and how position relates to electron arrangement.",
  "photosynthesis|https://www.bbc.co.uk/bitesize/guides/zg8nrwx/revision/1":
    "The photosynthesis equation, limiting factors and how light intensity, carbon dioxide and temperature affect rate.",
  "place-value|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-6-place-value/lessons":
    "Place value in whole numbers and decimals, including ordering and rounding.",
  "polynomials|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-5-expanding-triple-brackets/lessons":
    "Expanding three brackets in stages, then collecting the terms.",
  "polynomials|https://www.bbc.co.uk/bitesize/articles/zdtdh4j":
    "Factorising expressions by taking out a common factor and by difference of two squares.",
  "polynomials|https://openstax.org/books/college-algebra-2e/pages/5-5-zeros-of-polynomial-functions":
    "Finding zeros of polynomial functions, including the Rational Zero Theorem and factoring.",
  "pressure-fluids|https://www.physicsclassroom.com/tutorial/fluids/pressure/pressure-in-a-fluid":
    "Pressure in a fluid, and how depth and density change it.",
  "probability-basics|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-12-probability/lessons":
    "Probability scale, equally likely outcomes and the probability of an event not happening.",
  "proof|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-3-proof/lessons":
    "Algebraic proof and counterexamples, including setting up expressions for consecutive numbers.",
  "proportion|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-2-direct-and-inverse-proportion/lessons":
    "Direct and inverse proportion, and setting up equations from a proportional relationship.",
  "proportional-graphs|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-3-direct-and-inverse-proportion/lessons":
    "Graphs of direct and inverse proportion, including the shape of each.",
  "pythagoras|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-9-pythagoras/lessons":
    "Pythagoras' theorem, finding a missing side and the converse.",
  "quadratic-graphs|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-9-drawing-quadratic-graphs/lessons":
    "Plotting quadratic graphs from a table of values and reading roots and turning points.",
  "quadratics|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-8-solving-quadratics/lessons":
    "Solving quadratic equations by factorising, completing the square and the formula.",
  "radioactivity|https://www.bbc.co.uk/bitesize/guides/z3tb8mn/revision/2":
    "Radioactive decay, alpha, beta and gamma radiation and their penetration.",
  "rates-reaction|https://www.chemguide.co.uk/physical/basicrates/introduction.html":
    "Collision theory, activation energy and how concentration, temperature and surface area change rate.",
  "ratio|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-5-ratio/lessons":
    "Simplifying and sharing in a ratio, including ratios with three parts.",
  "rounding|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-7-rounding/lessons":
    "Rounding to decimal places and significant figures, and estimating.",
  "scatter-correlation|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-20-scatter-graphs/lessons":
    "Scatter graphs, correlation and drawing a line of best fit.",
  "sequences|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-7-sequences-nth-term/lessons":
    "Arithmetic sequences and finding the nth term.",
  "sets-venn|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-23-venn-diagrams/lessons":
    "Sets, Venn diagrams, union, intersection and conditional probability.",
  "sim-equations-quad|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-1-quadratic-simultaneous-equations/lessons":
    "Solving simultaneous equations where one equation is quadratic, by substitution.",
  "simultaneous|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-11-simultaneous-equations/lessons":
    "Solving simultaneous linear equations by elimination and substitution.",
  "sound-acoustics|https://www.physicsclassroom.com/class/sound/Lesson-1/Sound-is-a-Pressure-Wave":
    "Sound as a pressure wave, with compressions, rarefactions, wavelength and frequency.",
  "standard-form|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-4-standard-form/lessons":
    "Standard form: writing large and small numbers as a × 10ⁿ and calculating with them.",
  "straight-lines|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-15-equation-of-a-line/lessons":
    "The equation of a straight line, gradient, intercept and y = mx + c.",
  "subtraction|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-1-addition-and-subtraction/revision-guides":
    "Column subtraction, borrowing across zero and checking by addition.",
  "surds|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-1-surds/lessons":
    "Simplifying surds, rationalising denominators and calculating with surds.",
  "thermal-physics|https://www.physicsclassroom.com/tutorial/thermal-physics/heat-and-temperature/what-is-heat":
    "Heat and temperature, thermal energy transfer and the difference between the two ideas.",
  "transformations|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-17-transformations/lessons":
    "Translation, reflection, rotation and enlargement, with coordinates and scale factors.",
  "tree-diagrams|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-22-probability-trees/lessons":
    "Probability tree diagrams for independent and dependent events.",
  "trig-identity|https://www.bbc.co.uk/bitesize/guides/zyxv6yc/revision/2":
    "Trigonometric identities, including sin²θ + cos²θ = 1 and tanθ = sinθ/cosθ.",
  "trig-ratios|https://www.bbc.co.uk/bitesize/articles/zyjtfdm":
    "Sine, cosine and tangent ratios in right-angled triangles.",
  "trig-rule|https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-12-the-sine-rule/lessons":
    "The sine rule for finding sides and angles in non-right-angled triangles.",
  "vectors|https://www.bbc.co.uk/bitesize/articles/z26f7v4":
    "Vector notation, addition, subtraction and scalar multiplication.",
  "waves-basics|https://www.physicsclassroom.com/class/waves/Lesson-1/What-is-a-Wave":
    "What a wave is, including amplitude, wavelength, frequency and wave speed.",
  "work-power|https://www.physicsclassroom.com/class/energy/Lesson-1/Power":
    "Work, energy transfer and power, including P = W/t.",
};


/** A card must name the page's topic even when no author wrote a narrower note.
 *  The old fallback repeated one provider sentence ("A full GCSE lesson with
 *  worked examples") on every card, so the learner could not tell what the page
 *  covered before opening it. This derives the topic from the publisher's own
 *  page title and states the format, without claiming more than the link
 *  evidence supports. */
function pageTopic(provider: ProviderKey, pageTitle: string): string {
  const clean = pageTitle.replace(/\s*\|\s*[^|]+$/, "").trim().replace(/[?.!,;:]+$/, "");
  if (provider === "bbc" || provider === "mg" || provider === "mgr" || provider === "os" || provider === "mdn" || provider === "csu") {
    return clean.split(/\s+-\s+/)[0].trim();
  }
  if (provider === "pc") {
    return clean.replace(/^Physics Tutorial\s*-\s*/, "").trim();
  }
  return clean;
}

function defaultCoverage(provider: ProviderKey, pageTitle: string): string {
  const topic = pageTopic(provider, pageTitle);
  switch (provider) {
    case "mg":
    case "mgr":
      return `${topic}, with worked examples and practice questions on the same method.`;
    case "bbc":
      return `${topic}, explained with diagrams and a quiz.`;
    case "pc":
      return `${topic}, with diagrams and worked examples.`;
    case "cg":
      return `${topic}, with equations and worked examples.`;
    case "os":
      return `${topic}, with definitions and worked examples.`;
    case "csu":
      return `${topic}, taught through classroom activities without a computer.`;
    case "mdn":
      return `${topic}, from the request to the rendered page.`;
    case "w3":
      return `${topic}, with runnable examples.`;
    case "corbett":
      return `${topic}, with a worked video walkthrough.`;
  }
}

function build([conceptId, provider, url, pageTitle, contentAnchor]: Row): TeachingSource {
  const concept = CONCEPTS_BY_ID[conceptId];
  const p = PROVIDERS[provider];
  return {
    conceptId,
    title: concept.title,
    pageTitle,
    ...(contentAnchor ? { contentAnchor } : {}),
    provider: p.name,
    rightsId: p.rightsId,
    kind: p.kind,
    url,
    teaches: COVERAGE_NOTES[`${conceptId}|${url}`] ?? defaultCoverage(provider, pageTitle),
    language: "en",
    access: "free",
    linkOnly: true,
    verifiedAt: TEACHING_SOURCES_VERIFIED_AT,
    httpStatus: 200,
  };
}

/** A card is only as useful as its sentence. This is the gate's seam: an
 *  explicit URL note was authored for this page, rather than the provider
 *  fallback being printed under a new page title. A concept-wide note is not
 *  enough: the same URL can appear under three concepts and the note must say
 *  which part of the page this card means. */
export function hasAuthoredCoverage(conceptId: string, url: string): boolean {
  return Boolean(COVERAGE_NOTES[`${conceptId}|${url}`]);
}

/** Every link, flattened. The page and the gate read the same table. */
export const TEACHING_SOURCES: readonly TeachingSource[] = ROWS.map(build);

const BY_CONCEPT = new Map<string, TeachingSource[]>();
for (const source of TEACHING_SOURCES) {
  const list = BY_CONCEPT.get(source.conceptId) ?? [];
  list.push(source);
  BY_CONCEPT.set(source.conceptId, list);
}

/** Every verified teaching source for one concept. Empty is an honest answer:
 *  the lesson above is still complete, and no unrelated page is substituted. */
export function teachingSourcesFor(conceptId: string): readonly TeachingSource[] {
  return BY_CONCEPT.get(conceptId) ?? [];
}

export function teachingSourceCoverage(): {
  concepts: number;
  withSource: number;
  sources: number;
  byProvider: Record<string, number>;
} {
  const byProvider: Record<string, number> = {};
  for (const row of ROWS) {
    const name = PROVIDERS[row[1]].name;
    byProvider[name] = (byProvider[name] ?? 0) + 1;
  }
  return {
    concepts: Object.keys(CONCEPTS_BY_ID).length,
    withSource: BY_CONCEPT.size,
    sources: ROWS.length,
    byProvider,
  };
}
