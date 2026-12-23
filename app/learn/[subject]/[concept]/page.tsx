"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useI18n, useProfile, loadLocalProfileId, loadLocalProfileSecret, fetchProfile, useRecordedRevision } from "@/lib/client";
import * as api from "@/lib/api/client";
import { ApiError, answerQuestion } from "@/lib/api/client";
import { ctitle, cblurb, mcName, mcCoaching, namesNatively } from "@/lib/content-i18n";
import { dueLabel, fill, localeFor } from "@/lib/i18n-core";
import { isNextKind, type NextAction, type NextKind } from "@/lib/next-engine";
import { canonicalNext } from "@/lib/next-action";
import { loadLedger, conceptKnowledge, type LedgerFetch } from "@/lib/evidence-view";
import type { QuestionView } from "@/lib/questions";
import { SESSION_TARGET, type SessionResult } from "@/lib/session";
import { proofLabelKey, proofSentenceKey, verdictForGrade } from "@/lib/proof";
import { declareQuestion } from "@/lib/question-bank";
import { evidenceFor, currentSlip, retiredSlip, slipProgress } from "@/lib/learner-model";
import { isRetentionDue } from "@/lib/retention";
import SessionResultPanel from "@/components/session-result";
import { Dims } from "@/components/dims";
import TutorPanel from "@/components/tutor-panel";
import { getConcept, ancestorsOf, bySubject, descendantsOf } from "@/lib/genome";
import { SUBJECT_LABELS } from "@/lib/subjects";
import { MISCONCEPTIONS_BY_ID } from "@/lib/misconceptions";
import { HINT_LEVELS } from "@/lib/hints";
import MicroDiagnostic from "@/components/micro-diagnostic";
import { Loading } from "@/components/states";
import SpeakButton from "@/components/speak-button";
import { Icon } from "@/components/icons";
import PromptText from "@/components/prompt-text";
import { LessonMap } from "@/components/lesson-map";
import { FractionModel } from "@/components/fraction-model";
import { CircuitModel } from "@/components/circuit-model";
import { AtomModel } from "@/components/atom-model";
import { CellModel } from "@/components/cell-model";
import { SearchModel } from "@/components/search-model";
import { FactorModel } from "@/components/factor-model";
import { NumberLineModel } from "@/components/number-line-model";
import { FractionLineModel } from "@/components/fraction-line-model";
import { FractionOpsModel } from "@/components/fraction-ops-model";
import { modelForConcept } from "@/lib/interactive-models";
import { ModelShell } from "@/components/model-shell";
import MathText from "@/components/math-text";
import NumericAnswer from "@/components/numeric-answer";
import FractionAnswer from "@/components/fraction-answer";
import PairAnswer from "@/components/pair-answer";
import WorkSheet from "@/components/work-sheet";
import ListenFirst from "@/components/listen-first";
import PeerTeach from "@/components/peer-teach";
import LessonWorkedExample from "@/components/lesson-worked-example";
import LessonStudyTools from "@/components/lesson-study-tools";
import LessonStudio from "@/components/lesson-studio";
import SubjectLesson from "@/components/subject-lesson";
import UsagePing from "@/components/usage-ping";
import SubjectCheckInstructions from "@/components/subject-check-instructions";
import { hasRecordedAudio, isAudioSubject } from "@/lib/lesson-audio-config";
import { hasRecordedLessonAudio } from "@/lib/lesson-audio-coverage";
import { audioFigureFor } from "@/lib/lesson-audio-frames";
import { lessonStudioFor } from "@/lib/lesson-storyboard";
import LessonView from "@/components/content-platform/lesson-view";
import { lessonDocumentFor } from "@/lib/content-platform/flagships";
import RepairCard from "@/components/repair-card";
import { repairFor } from "@/lib/repair";
import { lessonVariantFor, planFor, ideaRouteFor, teachingLanguages, sectionsFor } from "@/lib/lesson-plans";
import { INSTRUCTIONAL_STAGE_LABEL_KEYS } from "@/lib/types";
// THE AUTHORED LESSON, WHERE ONE EXISTS.
//
// lib/lessons/authored is the authored set, judged against openmind.lesson/1.0
// by the same gate `npm run verify` runs. It is rendered only in English: the
// contract carries per-language translation records and none is complete, so
// showing an English authored lesson to a learner reading in French would be
// the silent mixture the translation rule forbids.
import type { AuthoredLesson } from "@/lib/lesson-contract";
import { AuthoredLessonReading } from "@/components/authored-lesson";
import { LessonStep, LessonSteps } from "@/components/lesson-steps";
import { LessonPlanFigure } from "@/components/lesson-plan-figure";
import { frameFigureFor } from "@/lib/lesson-frame-figures";
import { swahiliPlanFigure } from "@/lib/lesson-plan-figures-sw";
import { arabicPlanFigure } from "@/lib/lesson-plan-figures-ar";
import { hindiPlanFigure } from "@/lib/lesson-plan-figures-hi";
import { bengaliPlanFigure } from "@/lib/lesson-plan-figures-bn";
import { hausaPlanFigure } from "@/lib/lesson-plan-figures-ha";
import { amharicPlanFigure } from "@/lib/lesson-plan-figures-am";
import { indonesianPlanFigure } from "@/lib/lesson-plan-figures-id";
import { vietnamesePlanFigure } from "@/lib/lesson-plan-figures-vi";
import { spanishPlanFigure } from "@/lib/lesson-plan-figures-es";
import { frenchPlanFigure } from "@/lib/lesson-plan-figures-fr";
import { portuguesePlanFigure } from "@/lib/lesson-plan-figures-pt";
import { ProbabilitySimulation } from "@/components/probability-simulation";
import { ProbabilityVennActivity } from "@/components/probability-venn-activity";
import { ProbabilityTreeActivity } from "@/components/probability-tree-activity";
import { TREE_DIAGRAM_ACTIVITY } from "@/lib/probability-activities";
import { lessonStatus } from "@/lib/pilot";
import { lessonUi } from "@/lib/lesson-ui-i18n";
import { exampleFor } from "@/lib/culture";
import type { FlarePayload } from "@/lib/microdiag";
import { subjectFromParam } from "@/lib/subjects";

type Graded = {
  correct: boolean;
  explanation: string;
  /** The slip the ITEM was built to catch, named by the server after grading. */
  misconceptionId?: string | null;
  /** What the option THIS learner picked represents, when the family authored
   *  one. Server-sent with the grade only: a note about a wrong option read
   *  before choosing is a hint. */
  choiceNote?: string | null;
  answerIndex: number | null;
  flare?: FlarePayload | null;
  evidence?: AnswerEvidence | null;
};

/** WHAT THE SERVER SAW the answer being, returned with the grade.
 *
 *  The verdict says whether the answer was right. This says what it PROVED:
 *  whether the learner worked unaided, whether the idea was applied somewhere
 *  new, and whether this was delayed recall. All three are attributed
 *  server-side — the client renders them and never computes them, because a
 *  browser that could award itself autonomy could award itself mastery (§10,
 *  §14). Absent on an older response: the note is then simply not drawn, and
 *  no verdict is invented. */
type AnswerEvidence = { mode: "guided" | "independent" | "transfer"; hints: number; source: string; retained: boolean };

/** What the SERVE decided about difficulty, in the server's own words: which
 *  rule fired, the band the item actually falls in, and whether the learner
 *  needs support. The client renders it — it never computes it, because a
 *  browser that could compute its own reason could also invent one. */
type ServeTarget = { reason: "fresh" | "steady" | "stretch" | "repair"; band: number; scaffold: boolean; slipCheck?: boolean };

export default function ConceptPage() {
  const params = useParams<{ subject: string; concept: string }>();
  const subject = subjectFromParam(params?.subject);
  const conceptId = params?.concept ?? "";
  const c = getConcept(conceptId);
  /** THE AUTHORED LESSON, IF THIS CONCEPT HAS ONE. Null is the normal answer for
   *  most of the genome today, and every plan-only section is skipped rather than
   *  drawn empty — a card with a heading and no teaching is worse than no card. */
  const { t, lang } = useI18n();
  // THE LESSON LANGUAGE IS THE LEARNER'S CHOICE, NOT THE MENU'S.
  //
  // `lang` is the language of the buttons; `teachingLang` is the language the
  // learner asked to be TAUGHT in, saved on /access. They are often the same and
  // are allowed to differ — a learner who reads an English interface but is
  // taught in French must get the French plan. Before this, the page ignored the
  // field and used the menu language for both, so the choice on /access would
  // have changed nothing.
  const { state, set: setState, loading: profileLoading } = useProfile();
  const teachLang = state?.profile.teachingLang ?? lang;
  const ui = lessonUi(teachLang);
  /** THE LESSON FOR THE LEARNER'S DECLARED INSTRUCTIONAL STAGE, where an
   *  educator actually wrote one. `lessonVariantFor` never relabels the base
   *  lesson as the requested stage: today no stage-specific variant exists, so
   *  every learner reads the general base lesson and the notice below says so. */
  const declaredStage = state?.profile.instructionalStage;
  const lessonChoice = lessonVariantFor(conceptId, declaredStage, teachLang);
  const plan = lessonChoice?.plan ?? null;
  const lessonAudienceKey = lessonChoice && lessonChoice.audience !== "general"
    ? INSTRUCTIONAL_STAGE_LABEL_KEYS[lessonChoice.audience]
    : null;
  const declaredStageKey = declaredStage ? INSTRUCTIONAL_STAGE_LABEL_KEYS[declaredStage] : null;
  // WHICH MODEL THIS CONCEPT SHOWS, in one place: the plan may declare its own,
  // and a concept whose research is done may carry one without an authored plan
  // (`MODEL_BY_CONCEPT`). A concept with neither renders nothing.
  const lessonModel = modelForConcept(conceptId, plan?.interactive);
  // `plan.sections` is the authored shape; `sectionsFor` gives the plans that
  // predate it the same readable sequence without inventing a new body.
  const planSections = plan ? sectionsFor(plan) : [];
  // A LESSON IS THE TEXT ON THIS PAGE. There is no external video, resource
  // card or provider link to send the learner somewhere else: the authored
  // teaching, worked example, diagrams and practice are the whole lesson. This
  // keeps every lesson complete for an offline reader and stops a link from
  // being mistaken for the teaching itself.

  // The authored lesson replaces the plan's teaching where it exists, and adds
  // the parts a plan cannot carry (diagnostic, misconception corrections, guided
  // practice with hints, independent assessment with marking, transfer,
  // spaced retrieval). English only — see the import note above.
  // A translation is a WHOLE lesson or nothing: authoredLessonFor answers null
  // for a language with no complete translation, so a pupil never reads English
  // teaching under a translated heading.
  // THE SWAHILI DRAFT IS FETCHED AFTER FIRST PAINT. The English bundle does not
  // import the 24 Swahili lessons; this page asks for one only when the learner
  // chose Swahili as the teaching language. Until it arrives the page keeps its
  // normal English/plan state, then re-renders with the draft and its notice.
  // THE ENGLISH LESSON IS FETCHED AFTER FIRST PAINT TOO. Importing the authored
  // index here put all 136 lessons in one client chunk (about 1.5 MB
  // compressed) for every learner. Only this concept's lesson is requested.
  const [englishLesson, setEnglishLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "en") {
      setEnglishLesson(null);
      return;
    }
    let alive = true;
    api.englishLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setEnglishLesson(lesson);
      })
      .catch(() => { /* offline: the plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  const [swahiliLesson, setSwahiliLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "sw") {
      setSwahiliLesson(null);
      return;
    }
    let alive = true;
    api.swahiliLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setSwahiliLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  // THE FRENCH DRAFT IS FETCHED THE SAME WAY, AFTER FIRST PAINT. The English
  // bundle does not import the 24 French lessons; this page asks for one only
  // when French is the teaching language. Until it arrives the page keeps its
  // normal English/plan state, then re-renders with the draft and its notice.
  const [frenchLesson, setFrenchLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "fr") {
      setFrenchLesson(null);
      return;
    }
    let alive = true;
    api.frenchLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setFrenchLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  // THE PORTUGUESE DRAFT IS FETCHED THE SAME WAY, AFTER FIRST PAINT. The
  // English bundle does not import the 24 Portuguese lessons; this page asks
  // for one only when Portuguese is the teaching language. Until it arrives the
  // page keeps its normal English/plan state, then re-renders with the draft
  // and its notice.
  const [portugueseLesson, setPortugueseLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "pt") {
      setPortugueseLesson(null);
      return;
    }
    let alive = true;
    api.portugueseLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setPortugueseLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  // THE SPANISH DRAFT IS FETCHED THE SAME WAY, AFTER FIRST PAINT. The English
  // bundle does not import the 24 Spanish lessons; this page asks for one only
  // when Spanish is the teaching language. Until it arrives the page keeps its
  // normal English/plan state, then re-renders with the draft and its notice.
  const [spanishLesson, setSpanishLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "es") {
      setSpanishLesson(null);
      return;
    }
    let alive = true;
    api.spanishLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setSpanishLesson(lesson);
      })
      .catch(() => { /* offline: the legacy/English plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  // THE ARABIC DRAFT IS FETCHED AFTER FIRST PAINT, like the Spanish one. The
  // English bundle does not import the 24 Arabic lessons; this page asks for one
  // only when Arabic is the teaching language. Until it arrives the English/plan
  // state stays readable, then the page re-renders with the Arabic draft.
  const [arabicLesson, setArabicLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (teachLang !== "ar") {
      setArabicLesson(null);
      return;
    }
    let alive = true;
    api.arabicLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setArabicLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang]);
  // THE HINDI DRAFT IS FETCHED AFTER FIRST PAINT, like the Arabic one. The
  // English bundle does not import the 24 Hindi lessons; this page asks for one
  // only when Hindi is the teaching language. Until it arrives the English/plan
  // state stays readable, then the page re-renders with the Hindi draft.
  const [hindiLesson, setHindiLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    // Wait for the profile: before it loads, `teachLang` falls back to the
    // interface language, and a Hindi menu over an English-taught course must
    // not trigger the Hindi fetch. When the profile arrives, its teaching
    // language decides whether the request is made at all.
    if (profileLoading) return;
    if (teachLang !== "hi") {
      setHindiLesson(null);
      return;
    }
    let alive = true;
    api.hindiLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setHindiLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  // THE BENGALI DRAFT IS FETCHED AFTER FIRST PAINT, for the same reason as the
  // Hindi draft: the English bundle does not carry the 24 Bengali lessons. It is
  // requested only when the profile's teaching language is Bengali.
  const [bengaliLesson, setBengaliLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (profileLoading) return;
    if (teachLang !== "bn") {
      setBengaliLesson(null);
      return;
    }
    let alive = true;
    api.bengaliLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setBengaliLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  // THE HAUSA DRAFT IS FETCHED AFTER FIRST PAINT, like the Bengali one: the
  // English bundle does not carry the 24 Hausa lessons. It is requested only
  // when the profile's teaching language is Hausa.
  const [hausaLesson, setHausaLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (profileLoading) return;
    if (teachLang !== "ha") {
      setHausaLesson(null);
      return;
    }
    let alive = true;
    api.hausaLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setHausaLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  // THE AMHARIC DRAFT IS FETCHED AFTER FIRST PAINT, like the other draft sets:
  // the English bundle does not carry the 24 Amharic lessons. It is requested
  // only when the profile's teaching language is Amharic.
  const [amharicLesson, setAmharicLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (profileLoading) return;
    if (teachLang !== "am") {
      setAmharicLesson(null);
      return;
    }
    let alive = true;
    api.amharicLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setAmharicLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  // THE INDONESIAN DRAFT IS FETCHED AFTER FIRST PAINT, like the other draft sets:
  // the English bundle does not carry the 24 Indonesian lessons. It is requested
  // only when the profile's teaching language is Indonesian.
  const [indonesianLesson, setIndonesianLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (profileLoading) return;
    if (teachLang !== "id") {
      setIndonesianLesson(null);
      return;
    }
    let alive = true;
    api.indonesianLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setIndonesianLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  // THE VIETNAMESE DRAFT IS FETCHED AFTER FIRST PAINT, like the other draft sets:
  // the English bundle does not carry the 24 Vietnamese lessons. It is requested
  // only when the profile's teaching language is Vietnamese.
  const [vietnameseLesson, setVietnameseLesson] = useState<AuthoredLesson | null>(null);
  useEffect(() => {
    if (profileLoading) return;
    if (teachLang !== "vi") {
      setVietnameseLesson(null);
      return;
    }
    let alive = true;
    api.vietnameseLesson(conceptId)
      .then((lesson) => {
        if (alive && lesson) setVietnameseLesson(lesson);
      })
      .catch(() => { /* offline: the English/plan lesson stays readable */ });
    return () => { alive = false; };
  }, [conceptId, teachLang, profileLoading]);
  const authoredLesson = (teachLang === "vi" ? vietnameseLesson : null) ??
    (teachLang === "id" ? indonesianLesson : null) ??
    (teachLang === "am" ? amharicLesson : null) ??
    (teachLang === "ha" ? hausaLesson : null) ??
    (teachLang === "bn" ? bengaliLesson : null) ??
    (teachLang === "hi" ? hindiLesson : null) ??
    (teachLang === "ar" ? arabicLesson : null) ??
    (teachLang === "es" ? spanishLesson : null) ??
    (teachLang === "en" ? englishLesson : null) ??
    (teachLang === "sw" ? swahiliLesson : teachLang === "fr" ? frenchLesson : teachLang === "pt" ? portugueseLesson : null);
  // Derived once per lesson/language, not on every one-second session tick.
  const studio = useMemo(
    () => (authoredLesson ? lessonStudioFor(authoredLesson, teachLang, frameFigureFor(conceptId, teachLang)) : null),
    [authoredLesson, teachLang, conceptId],
  );
  /** THE CONTENT-PLATFORM DOCUMENT, WHERE ONE EXISTS. It is separate from the
   *  authored plan: a plan is prose in the existing format, while a document
   *  carries typed blocks, assessment contracts and block-level provenance.
   *  The first three documents are a vertical slice, not a claim that every
   *  concept has one. */
  const platformLesson = lessonDocumentFor(conceptId);
  /** WHAT THE PILOT SAYS ABOUT THIS CONCEPT. `unavailable-for-pilot` means no
   *  complete lesson exists, and this page must not dress the genome paragraph
   *  as one. `needs-educator-review` means a complete plan that no qualified
   *  teacher has signed; it is shown with that fact on the screen. */
  const pilotStatus = lessonStatus(conceptId, teachLang);
  /** IS THIS LESSON ACTUALLY IN THE READER'S LANGUAGE? Read from the translated
   *  plans themselves, not from "a language was chosen": the note below used to
   *  say the teaching is English even where it is not (and still says nothing
   *  where it is). One sentence per state, and each states a fact. */
  const taughtHere = teachLang !== "en" &&
    (teachingLanguages(conceptId).includes(teachLang) ||
      ((teachLang === "sw" || teachLang === "fr" || teachLang === "pt" || teachLang === "es" || teachLang === "ar" || teachLang === "hi" || teachLang === "bn" || teachLang === "ha" || teachLang === "am" || teachLang === "id" || teachLang === "vi") && Boolean(authoredLesson)));
  // The SERVED view, not the bank's Question: the answer is not on the wire,
  // and the type is what stops a surface from reaching for it.
  const [q, setQ] = useState<QuestionView | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [graded, setGraded] = useState<Graded | null>(null);
  /** This answer is held on the device and will be marked on reconnect (§4
   *  offline). A third outcome beside right and wrong: the answer exists, the
   *  marking does not yet. */
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState("");
  const [why, setWhy] = useState<ServeTarget | null>(null);
  const [stage_, setStage_] = useState<"lesson" | "practise" | "transfer">("lesson");
  /**
   * WHICH STAGE OF THIS PAGE IS ON SCREEN — read, or practise.
   *
   * The page used to stack all of it: the status card, the lesson, "teach
   * someone else", the misconceptions, the evidence, the question and the tutor. Measured on a 1,215px screen it ran 2,542px, so the
   * question was two screens below the point where a learner arrived and the
   * tutor sat beside a card they had to scroll to find. The four chips at the
   * top (1 Read · 2 Practise · 3 Prove · 4 Transfer) already told a learner this
   * page HAS stages; they simply did not switch anything. They switch now, and
   * the two of them that are views are buttons.
   *
   * Prove and Transfer are NOT views: they are stages of the session the SERVER
   * drives (a marked answer, then a re-framed one), so they stay status chips —
   * a chip that could be pressed to show a question that has not been staged
   * would be a control that lies about what it does.
   */
  const [view, setView] = useState<"read" | "practise">("read");
  /** A view switch is a new screen, so it starts at the top. Without this a
   *  learner who pressed "Now your turn" at the foot of a 6,000px lesson kept
   *  the old scroll offset when the much shorter practice view rendered — the
   *  button had worked, but the screen did not visibly change. */
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.scrollTo(0, 0);
  }, [view]);
  /**
   * Did the transfer serve achieve a genuinely different surface?
   *
   * `null` until a transfer question is served (nothing to say yet). `false`
   * means the server could not re-frame this concept's question and served a
   * harder version of the SAME form — real stretch, but not transfer, and the
   * header must not claim otherwise. The server decides it; the client only
   * reports what the serve handed it (`reframed`).
   */
  const [reframed, setReframed] = useState<boolean | null>(null);
  /**
   * Can this concept's questions be put on a second surface at all? A fact the
   * SERVER owns (it asks the re-framer: lib/transfer.ts#canTransfer) and every
   * serve carries. It decides whether the last step of the path is Transfer or
   * deeper work on the same question — 133 of the 135 concepts in the bank
   * cannot yet be re-framed, and the path used to promise all of them transfer.
   * Undefined means "not told yet" (the first serve is still in flight).
   */
  const [transferable, setTransferable] = useState<boolean | undefined>(undefined);
  const [transferOk, setTransferOk] = useState(false);
  const busy = useState(false);
  // Audit P0-E moved every write behind the profile's capability secret. This
  // page was missed, so serve/answer/hint answered 401 and practice could not
  // be answered at all in a browser. Read it per request (never at render) and
  // a legacy profile binds it on the first call.
  const withSecret = () => loadLocalProfileSecret() ?? "";

  // ── The learning session (§ closed loop) ──────────────────────────────────
  // A session has a target, an end, and a result that says what changed. The
  // baseline it is measured against is captured server-side, so the before/after
  // on the result screen cannot be flattered by the client.
  const [phase, setPhase] = useState<"idle" | "active" | "feedback" | "proving" | "complete">("idle");
  const [target, setTarget] = useState(SESSION_TARGET);
  const [count, setCount] = useState(0);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [sessErr, setSessErr] = useState("");
  const [nextAction, setNextAction] = useState<NextAction | null>(null);
  // The ledger, so this page's decisions come through the same door as Home's.
  // Loaded lazily: the lesson renders from the model immediately, and the
  // citations arrive with the ledger.
  const [ledger, setLedger] = useState<LedgerFetch | null>(null);
  // Every confirmed recorded write — a practice answer, a lesson check, a
  // checkpoint item — re-reads this page's ledger. The profile arrives through
  // the shared provider on the same signal.
  const recorded = useRecordedRevision();
  // Work a teacher set on THIS concept, if any: the deadline a learner needs
  // while they are actually doing the work, not only on Home. Null covers
  // "none set" AND "the read failed" — this page never claims either on the
  // strength of the other, and the panel on Home reports a failed read.
  const [assignedDue, setAssignedDue] = useState<number | null>(null);
  // The tutor is a PANEL beside the question (§tutor), not a page: on a phone
  // it is a sheet the learner opens with one button.
  const [tutorOpen, setTutorOpen] = useState(false);
  // Whether the full explanation has been asked for. On a wrong answer the
  // coaching line teaches and the explanation is OFFERED — dumping three
  // paragraphs on a learner the moment they get something wrong is how
  // feedback stops being read at all.
  const [showWhy, setShowWhy] = useState(false);
  /** The forgotten-learner gate above the teaching, opened once and never reset:
   *  the answer stays visible for the sitting, because hiding a worked recall again
   *  would make a learner who scrolled past it go looking in the practice. */
  const [recalled, setRecalled] = useState(false);

  // The exercise clock: how long this sitting has been open. A stopwatch, not
  // a deadline — it starts when a session starts and stops when it closes, so
  // a learner can see that the eight minutes the card promised is eight
  // minutes and not a guess. It is the learner's own clock, never a score.
  const [clock, setClock] = useState(0);
  const clockFrom = useRef<number | null>(null);
  useEffect(() => {
    const running = phase === "active" || phase === "feedback" || phase === "proving";
    if (!running) { clockFrom.current = null; return; }
    if (clockFrom.current === null) clockFrom.current = Date.now();
    const id = setInterval(() => setClock(Date.now() - (clockFrom.current ?? Date.now())), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const prereqs = c ? c.prereqs : [];
  // DIRECT next steps, not every descendant: a path that lists all of algebra
  // after one arithmetic lesson is a syllabus, not a next move. A ROOT concept
  // has no dependent, though, and used to have no forward path at all; follow
  // the subject's own teaching order in that case, so every starting point has
  // somewhere to go rather than only a link back to the map.
  const nextSteps = c
    ? (() => {
        const peers = bySubject(c.subject);
        const direct = peers.filter((x) => x.prereqs.includes(c.id));
        // A DEPENDENT IS NOT ALWAYS THE NEXT THING TO LEARN. `place-value` is a
        // prerequisite of `standard-form` and `number-bases`, both several
        // stages later, so the old rule sent a learner who had just met digits
        // straight to standard form while addition, subtraction and decimals —
        // the actual next ideas — were never offered. Prefer dependents at this
        // stage or the one above; when every dependent is a leap, follow the
        // subject's own teaching order instead. This is the forward half of
        // "start from scratch": the first lesson has to lead to the second.
        const cStage = c.stage ?? 0;
        const soon = direct.filter((x) => (x.stage ?? 0) <= cStage + 1);
        if (soon.length > 0) return soon;
        const at = peers.findIndex((x) => x.id === c.id);
        return at >= 0 ? peers.slice(at + 1, at + 3) : [];
      })()
    : [];
  const id = loadLocalProfileId();

  useEffect(() => {
    const pid = loadLocalProfileId();
    if (!pid || !conceptId) return;
    let alive = true;
    api.assignments(pid)
      .then((j) => {
        // The deadline of the work that covers THIS concept, if any was set.
        const w = (j.assigned ?? []).find((x) => x.assignment.conceptIds.includes(conceptId));
        if (alive && w) setAssignedDue(w.assignment.dueAt);
      })
      .catch(() => { /* no assignment read here — Home says so if it failed */ });
    return () => { alive = false; };
  }, [conceptId]);

  // What kind of work this is, taken from the plan rather than guessed: if the
  // engine's top recommendation is this concept, its action names the session
  // (a repair session is not the same work as a stretch one).
  const intent = useMemo<NextKind>(() => {
    // An explicit intent wins: a paper's "practise this weakness" or the
    // mistakes page says *what kind of work this is* — a repair session is not
    // the same work as a stretch one, and the result screen must say so.
    if (typeof window !== "undefined") {
      const asked = new URLSearchParams(window.location.search).get("intent");
      if (asked && isNextKind(asked)) return asked;
    }
    // The KIND is the model's to choose — a ledger that has not arrived yet
    // changes an action's CITATIONS, never which work is next — so this stays
    // right while the fetch is in flight, and the action it reads is flagged
    // `unknown` rather than dressed up as an evidence-free decision.
    // Through the ONE canonical door, like Home, My Evidence and /learn — a
    // lesson result is a learner-facing recommendation, not a separate engine.
    const top = state
      ? canonicalNext(state, ledger, { tt: t, title: (cid) => ctitle(lang, cid), subject })?.action
      : undefined;
    return top && top.conceptId === conceptId ? top.kind : "PRACTISE";
  }, [state, conceptId, t, lang, ledger]);

  const load = useCallback(async () => {
    if (!id) { setErr(t("common.anon")); return; }
    setPicked(null);
    setGraded(null);
    setSaved(false);
    setStuck(false);
    setHint(null);
    setHintLevel(0);
    setStage_("lesson");
    setTransferOk(false);
    let body: api.ServedQuestionResponse;
    try {
      body = await api.serveQuestion(id, conceptId, { lang });
    } catch (e) {
      setErr(e instanceof ApiError ? (e.code || `HTTP ${e.status}`) : `HTTP ?`);
      return;
    }
    setQ(body.question ?? null);
    if (typeof body.transferable === "boolean") setTransferable(body.transferable);
    setWhy(body.target ?? null);
    // When the serve says this learner needs support, the ladder is OPEN rather
    // than merely available: a student who is struggling should not have to
    // guess that help exists. Nothing is recorded by opening it — hint credit
    // is only counted when a hint is actually asked for.
    setStuck(Boolean(body.target?.scaffold));
    setServedAt(Date.now());
  }, [id, conceptId, t, lang]);

  /** Open (or resume) the session. Resuming matters: a dropped connection must
   *  not silently restart the measurement the learner has already given. */
  const start = useCallback(async () => {
    if (!id) return;
    setSessErr("");
    setResult(null);
    setNextAction(null);
    try {
      // Resuming is the server's decision: a session already open for this
      // concept continues rather than silently restarting the measurement.
      const body = await api.startSession(id, conceptId, { kind: intent });
      setTarget(body.session?.target ?? SESSION_TARGET);
      setCount(body.session?.asked ?? 0);
      setPhase("active");
    } catch {
      setSessErr(t("sess.err"));
    }
  }, [id, conceptId, intent, t]);

  // Open the session once per concept visit. Without this guard the effect
  // re-fires when the profile refreshes (which changes `intent`, hence `start`)
  // and re-opening the session would clear the result panel the learner is
  // reading — the loop would close and then immediately rewind.
  const opened = useRef<string | null>(null);
  useEffect(() => {
    const key = `${id}:${conceptId}`;
    if (!id || opened.current === key) return;
    opened.current = key;
    void (async () => { await start(); await load(); })();
  }, [id, conceptId, start, load]);

  // The ledger for this page's decisions. Non-blocking and independent of the
  // session: the lesson renders from the model at once, and the citations
  // arrive when the ledger does (exactly as Home's card does).
  useEffect(() => {
    if (!id) return;
    let alive = true;
    loadLedger(id).then((l) => { if (alive) setLedger(l); });
    return () => { alive = false; };
    // `withSecret` is a fresh closure each render, so it must not be a dep or
    // this fetches on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, recorded]);

  // ── The "I'm stuck" ladder: graduated scaffolding, recorded per request ──
  const [stuck, setStuck] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [hintBusy, setHintBusy] = useState(false);
  const [servedAt, setServedAt] = useState(0);
  /** The newest record read wins. Each answer starts a profile+ledger fetch;
   *  two quick answers can resolve out of order, and the older reply must not
   *  paint over the newer record it was sent before. `finish()` bumps the same
   *  token, so its recomputed plan cannot be replaced by a read that started
   *  earlier. */
  const evidenceRead = useRef(0);

  // A CONCEPT BELONGS TO ONE SUBJECT. `/learn/maths/kinematics` used to render
  // a Physics lesson under a Mathematics breadcrumb, and its result panel then
  // computed the next action for the URL's subject. Refuse the mismatch rather
  // than teaching the right lesson under the wrong course label.
  if (!c || c.subject !== subject) {
    return (
      <div className="container narrow" style={{ paddingTop: 48 }}>
        <p className="eyebrow"><span className="no">!</span> 404</p>
        <h1 className="visually-small">{t("learn.notFound")}</h1>
        {/* THE LABEL NAMES WHERE IT GOES. It read "Five subjects, one Knowledge
            Genome" — that is /learn's own heading — on a link that returns to
            ONE subject. A back link whose words describe a different page is a
            learner's cue to expect the wrong screen. */}
        <Link href={`/learn/${subject}`} className="btn ghost">← {t(SUBJECT_LABELS[subject])}</Link>
      </div>
    );
  }

  // ── THE HARD GATE ────────────────────────────────────────────────────────
  // No complete lesson means no lesson. The genome paragraph is real, useful
  // background material, and it is kept — but behind a disclosure that says
  // what it is. Rendering it in the lesson's position, under "The idea", was
  // the defect that made 120 concepts look taught.
  if (!pilotStatus.plan) {
    /* A GAP IS A DETOUR, NOT A DEAD END.
     *
     *  The gate must not dress the genome paragraph as a lesson (lib/pilot.ts).
     *  But a learner who arrived here from the subject map still needs somewhere
     *  to go, and the honest destination is a concept that HAS a complete
     *  lesson. Prerequisites come first — they are what this idea builds on —
     *  then the concepts that build on it, then any other authored lesson in
     *  the same subject. Only plans that exist are offered; nothing here claims
     *  the concept itself is taught.
     */
    const taught = (ids: string[]) =>
      ids.filter((id) => id !== c.id && planFor(id)).slice(0, 3);
    const nearby = [
      ...taught(c.prereqs),
      ...taught(descendantsOf(c.id)),
      ...taught(bySubject(c.subject).map((x) => x.id)),
    ].filter((id, i, arr) => arr.indexOf(id) === i).slice(0, 3);

    return (
      <div className="container narrow" style={{ paddingTop: 40 }}>
        <p className="eyebrow">{t(`subj.${c.subject}`)} · {ctitle(lang, c.id)}</p>
        <h1>{ctitle(lang, c.id)}</h1>
        <p className="lead">{cblurb(lang, c.id)}</p>
        {lang !== "en" && <p className="small muted" role="note">{t("lq.teachNoteAll")}</p>}
        <section className="card" data-content-state="unavailable-for-pilot" lang="en">
          <p className="eyebrow" style={{ margin: 0 }}><span className="no">!</span> Not available as a lesson</p>
          <p style={{ margin: "10px 0 6px", fontWeight: 650 }}>
            This concept does not yet have a complete lesson, so it is not in the pilot learning path.
          </p>
          <p className="small muted" style={{ margin: 0 }}>
            A complete lesson teaches the idea in sequence, works an example, names the common
            mistakes and gives practice with feedback. This concept has none of that yet. The
            paragraph below is background material, not teaching.
          </p>
          <details style={{ marginTop: 14 }}>
            <summary className="small">Read the background note (not a lesson)</summary>
            <p className="reading lesson-text" style={{ marginTop: 10 }}>{c.lesson}</p>
          </details>
        </section>
        {nearby.length > 0 && (
          <section className="card soft" style={{ marginBottom: 18 }} lang="en">
            <p className="eyebrow" style={{ margin: 0 }}><span className="no">→</span> Start with a complete lesson</p>
            <p className="small muted" style={{ margin: "6px 0 10px" }}>
              These nearby ideas have a full lesson: the teaching in sequence, a worked example,
              the common mistakes, and practice with feedback.
            </p>
            <div className="actions" style={{ marginTop: 0 }}>
              {nearby.map((id) => (
                <Link key={id} className="btn small" href={`/learn/${c.subject}/${id}`}>
                  {ctitle(lang, id)} →
                </Link>
              ))}
            </div>
          </section>
        )}
        {c.prereqs.length > 0 && (
          <section className="card soft" style={{ marginBottom: 18 }}>
            <p className="eyebrow" style={{ margin: 0 }}>{t("learn.buildsOn")}</p>
            <ul className="lesson-list">
              {c.prereqs.map((p) => (
                <li key={p}><Link href={`/learn/${subject}/${p}`}>{ctitle(lang, p)}</Link></li>
              ))}
            </ul>
          </section>
        )}
        <Link href={`/learn/${subject}`} className="btn ghost small">← {t(SUBJECT_LABELS[subject])}</Link>
      </div>
    );
  }

  /** Submit an answer. ONE function for both response kinds, because the
   *  consequence of an answer — evidence, feedback, the session's count — must
   *  be identical whichever way it was given. Only the field the server reads
   *  differs: `choiceIndex` for a picked option, `numericAnswer` for a typed
   *  one. The server decides which shape the staged question actually was, so
   *  a client cannot grade a numeric item by picking an option.
   */
  async function answer(i: number) {
    await submit({ choiceIndex: i });
  }

  /** A server refusal, in the learner's language.
   *
   *  The raw codes name internal states — "not a number", "stale or unknown
   *  question", "bad request" — and the last of those reads as an accusation
   *  aimed at the learner. A learner typing a letter into a number box was shown
   *  the literal string "bad request" in the feedback panel. Known codes get
   *  their own sentence; anything else gets the neutral one.
   */
  function refusalText(code: unknown): string {
    if (code === "not a number" || code === "not a fraction" || code === "not a pair") return t("answer.needNumber");
    return t("common.error");
  }

  async function submit(
    given:
      | { choiceIndex: number }
      | { numericAnswer: string }
      | { fractionAnswer: { numerator: string; denominator: string } }
      | { pairAnswer: { x: string; y: string } },
  ) {
    if (graded || saved || !q || busy[0] || !id) return;
    busy[1](true);
    if ("choiceIndex" in given) setPicked(given.choiceIndex);
    try {
      // Every answer names its own SUBMISSION, and is delivered through the
      // queue's poster so a connection that drops mid-answer holds the work
      // instead of losing it. Online this is also what makes a lost response
      // safe: the server derives the ledger event's id from the submission, so
      // a replay is the same event rather than a second answer.
      const outcome = await answerQuestion({
        id, conceptId, questionId: q.id, ...given,
        ms: servedAt ? Date.now() - servedAt : undefined,
        lang,
      });
      if (outcome.kind === "offline") {
        // Not marked yet, and the learner is told exactly that. The question is
        // NOT consumed: nothing has been recorded, so nothing may be advanced.
        setSaved(true);
        return;
      }
      if (outcome.kind === "error") {
        setErr(refusalText(outcome.code));
        return;
      }
      const body = outcome.verdict;
      const correct = body.correct;
      const g: Graded = { correct, explanation: body.explanation, misconceptionId: body.misconceptionId, choiceNote: body.choiceNote ?? null, answerIndex: body.answerIndex, flare: body.flare ?? null, evidence: (body.demonstrated as AnswerEvidence | undefined) ?? null };
      setGraded(g);
      // THE RECORD IS RE-READ AS SOON AS AN ANSWER IS MARKED. The evidence
      // panel below and every other surface read the shared profile and the
      // ledger; before this, both stayed at their pre-answer values until a
      // hard reload, so the page could say "not yet measured" under an answer
      // it had just marked. The write has already happened server-side — this
      // fetches the result, and it does not block the feedback.
      const read = ++evidenceRead.current;
      void Promise.all([fetchProfile(id), loadLedger(id)]).then(([fresh, led]) => {
        if (read !== evidenceRead.current) return;
        if (fresh) setState(fresh);
        setLedger(led);
      });
      // The session's own count of what it has asked; the server holds the same
      // count authoritatively (it increments on grading) and wins at finish.
      setCount((n) => n + 1);
      setPhase("feedback");
      if (correct && stage_ === "transfer") setTransferOk(true);
    } finally {
      busy[1](false);
    }
  }

  /** Close the session: recompute the plan from the evidence just given and show
   *  what changed. Home is re-read afterwards so it renders the NEW decision. */
  async function finish() {
    if (!id) return;
    setSessErr("");
    try {
      let body: Record<string, unknown>;
      try {
        body = await api.finishSession(id, conceptId);
      } catch (e) {
        // "Nothing to close" is a different sentence from "we could not close
        // it", and a learner who never opened a session deserves the first.
        setSessErr(t(e instanceof ApiError && e.code === "no_session" ? "sess.nothing" : "sess.err"));
        return;
      }
      setResult(body.result as SessionResult);
      setPhase("complete");
      // Pull the recomputed state so the page (and Home, via the shared profile)
      // shows the plan the session produced rather than the one it started with.
      // The session just wrote evidence, so the ledger is re-read rather than
      // reused: the recomputed plan has to be the one the new evidence produced.
      // Invalidate any answer-read still in flight: this fetch is the newest
      // record, because it happens after the session has written its result.
      ++evidenceRead.current;
      const [fresh, led] = await Promise.all([fetchProfile(id), loadLedger(id)]);
      setLedger(led);
      if (fresh) {
        setState(fresh);
        setNextAction(canonicalNext(fresh, led, { tt: t, title: (cid) => ctitle(lang, cid), subject })?.action ?? null);
      }
    } catch {
      setSessErr(t("sess.err"));
    }
  }

  /** THE NEXT STEP WHEN IT IS THIS CONCEPT — the result screen's "Continue to
   *  my next step" used to point at this page and do nothing (measured: the
   *  anchor's href equalled location.pathname, so the router kept the panel on
   *  screen). Starting the next session HERE is what "continue" means when the
   *  engine's answer is "more work on this idea": a fresh standing measured from
   *  the model as it now is, not a navigation to nowhere. */
  async function startNext() {
    setSessErr("");
    setView("practise");
    await start();
    await load();
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Serve a fresh practice question — used for the transfer flow. */
  async function loadTransfer() {
    if (!id) return;
    setStage_("transfer");
    setTransferOk(false);
    setGraded(null);
    setPicked(null);
    setErr("");
    setHint(null);
    setHintLevel(0);
    setStuck(false);
    (async () => {
      try {
        // Transfer intent declared server-side: harder question staged, and the
        // grading is attributed as transfer by the server, not the client.
        const body = await api.serveQuestion(id, conceptId, { intent: "transfer", lang });
        const q = body.question;
        if (!q) return;
        setReframed(typeof body.reframed === "boolean" ? body.reframed : null);
        if (typeof body.transferable === "boolean") setTransferable(body.transferable);
        setQ(q);
        setServedAt(Date.now());
      } finally {
        // busy[1] is the setter from `const busy = useState(false)`.
        (busy as [boolean, (v: boolean) => void])[1](false);
      }
    })();
  }

  async function askHint(level: number) {
    if (!q || !id || hintBusy) return;
    setHintBusy(true);
    try {
      let body: api.HintPayload;
      try {
        body = await api.hint(id, conceptId, q.id, level);
      } catch (e) {
        setErr(e instanceof ApiError ? (e.code || `HTTP ${e.status}`) : t("common.error"));
        return;
      }
      const h = body.hint;
      if (h && (typeof h === "string" || typeof h.key === "string" || typeof h.text === "string")) {
        // KEY FIRST, THEN THE QUESTION'S OWN TEXT — the published twin composes
        // it in this order (docs/app.js) and this page used to do it the other
        // way round, so a rung that says "Subtract 5 from both sides" after
        // "Start from what the question gives you" read back to front. It
        // matters now that a rung can open with a translated sentence and follow
        // it with a repair's step: the lead-in has to come first.
        setHint(typeof h === "string" ? h : [h.key ? t(h.key) : "", h.text].filter(Boolean).join(" "));
        setHintLevel(level);
      } else {
        setErr(t("common.error"));
      }
    } finally {
      setHintBusy(false);
    }
  }

  const progress = state?.progress[conceptId];
  /** IS THIS CONCEPT DUE FOR RETENTION? Asked of the scheduler, not of a flag:
   *  `lib/retention.ts#isRetentionDue` is the same function the serve path calls to
   *  stamp an answer `source: "retrieval"`, so the card below and the ledger's
   *  attribution cannot disagree about whether this learner has met the idea and
   *  let it fade. False until the record has loaded — a loading ledger is not a
   *  forgotten topic. */
  const faded = state ? isRetentionDue(state, conceptId) : false;
  /** A RETRIEVAL PROMPT NEEDS A COMMITTED ANSWER, not a reveal button. Kept in
   *  the page rather than a component because this card sits ABOVE the teaching
   *  and its copy is already translated. */
  const [recallDraft, setRecallDraft] = useState("");
  /** THE SLIP STILL LIVE ON THIS CONCEPT, and the repair for it when one has
   *  been written. Both come from the product's one rule (`currentSlip`: three
   *  clean answers retire a belief), so the lesson, the hint ladder and the
   *  serve can never disagree about whether a mistake is still current. */
  const liveSlip = currentSlip(progress);
  const liveRepair = repairFor(conceptId, liveSlip?.id ?? null);
  /** …AND HOW CLOSE IT IS TO BEING RETIRED. `currentSlip`'s rule is three clean
   *  answers, and the section below promised that rule in words while showing
   *  nothing: the second and third clean answers looked like ordinary practice
   *  rather than like the thing that closes the loop. The count comes from
   *  `slipProgress`, which asks `currentSlip` rather than re-deriving, so this
   *  line cannot disagree with the card beside it. */
  const slipToGo = slipProgress(progress);
  /** The same slip AFTER the repair held — the other end of the same rule, shown
   *  so a learner is told the loop closed instead of being left to notice that a
   *  card stopped appearing. */
  const retired = retiredSlip(progress);
  // The learner's own evidence for this concept, straight from the model every
  // other surface reads — shown before practice, so "practise this" is never a
  // bare instruction. "Not yet proven independently" is a real answer; the
  // panel never fills a gap with a number.
  const evidence = state ? evidenceFor(state, conceptId) : null;
  // THE ROUTE THROUGH THE IDEA THIS LEARNER READS, chosen from that same
  // evidence. Computed here rather than in the JSX because BOTH the card and the
  // read-aloud button must speak the same version of the lesson: a learner who
  // reads one route and hears another has been given two lessons at once.
  // `default` is the plan's own paragraphs, so an unauthored route changes
  // nothing — see lib/lesson-plans.ts#ideaRouteFor.
  const ideaRoute = plan ? ideaRouteFor(plan, evidence) : null;
  // THE PICTURE A FRAME CARRIES. The plan's own figure when it has one; for the
  // seven maths plans that deliberately have none, the lesson's authored
  // representation figure. Nothing is drawn and no lesson word is changed.
  const audioFigure = authoredLesson ? audioFigureFor(authoredLesson, teachLang === "en" ? plan?.figure ?? null : teachLang === "sw" ? swahiliPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "ar" ? arabicPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "hi" ? hindiPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "bn" ? bengaliPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "ha" ? hausaPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "am" ? amharicPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "id" ? indonesianPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "vi" ? vietnamesePlanFigure(conceptId, plan?.figure ?? null) : teachLang === "es" ? spanishPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "fr" ? frenchPlanFigure(conceptId, plan?.figure ?? null) : teachLang === "pt" ? portuguesePlanFigure(conceptId, plan?.figure ?? null) : teachLang === "sw" ? plan?.figure ?? null : null) : null;
  // WHAT WE KNOW about this concept, from the LEDGER's projection — the same
  // rows Mind and the evidence record read, so "Application: Developing" means
  // the identical thing on all three surfaces. Null while the ledger is in
  // flight: a loading ledger is not an empty one, and the dims below are not
  // drawn until the record has actually been read.
  const knowledge = ledger ? conceptKnowledge(ledger.projection, conceptId, t).rows : null;

  // Each new marking starts closed.
  useEffect(() => { setShowWhy(false); }, [graded]);

  // Learning path stages: lesson → practise → prove → transfer, now driven by
  // the session's own lifecycle instead of by "is there a question on screen".
  const stageDone: Record<string, boolean> = {
    lesson: true,
    practise: count >= target,
    prove: phase === "complete",
    transfer: transferOk,
  };
  const stageActive: Record<string, boolean> = {
    lesson: phase === "idle",
    practise: (phase === "active" || phase === "feedback") && stage_ !== "transfer",
    prove: stage_ === "transfer" || phase === "complete",
    transfer: stage_ === "transfer",
  };

  /** The stage actually on screen: the learner's own choice, and nothing else.
   *  It deliberately does NOT follow `phase`. The session opens on mount (so a
   *  dropped connection resumes rather than restarts), which means `phase` is
   *  already `"active"` the instant the page renders — a view derived from it
   *  would drop every learner onto a question before they had read the lesson,
   *  on a page whose first chip says "1. Read". */
  const showing: "read" | "practise" = view;

  // WHICH QUESTION THE LEARNER IS LOOKING AT, in one place.
  //
  // `count` is how many answers the server has graded, and it advances on
  // GRADING — not when the next question loads. Reading count + 1 unconditionally
  // relabelled the page "Question 2 of 5" the instant Q1 was answered, while Q1's
  // "not yet" and its Explanation/Retry controls were still the thing being read:
  // the header contradicted the panel beside it on the one screen that is a
  // countdown. Three call sites printed it, so they could disagree with each
  // other too; they read this now.
  //
  // The predicate is `graded`, because that is the value the screen itself uses
  // to choose between the feedback and the choices — `phase` looks equivalent but
  // is not: `load()` (the Next/Retry control) clears `graded` and serves a fresh
  // question without ever moving `phase` off "feedback", so a phase-based counter
  // under-reports by one for every question after a retry.
  const qOrdinal = Math.min(graded ? count : count + 1, target);

  /** WHICH OF THE FOUR STEPS THE PRACTICE SCREEN IS ON, as a number, so the
   *  compact indicator and its sentence cannot disagree: 2 while answering the
   *  set, 3 on the result, 4 on the unfamiliar-question stage. */
  const practiceStep = stage_ === "transfer" ? 4 : result ? 3 : 2;
  const practiceStepKey = practiceStep === 4 ? "path.transfer" : practiceStep === 3 ? "path.prove" : "path.practise";

  return (
    <div className="container session-page" style={{ paddingTop: 40 }} dir={taughtHere && teachLang === "ar" ? "rtl" : undefined}>
      {/* ONE COUNT PER TAB PER LESSON. It sends no cookie and stores no learner
          fact; a failure is silent, so the lesson never depends on stats. */}
      <UsagePing subject={subject} conceptId={conceptId} lang={lang} />
      {/* THE PRACTICE SCREEN DOES NOT OPEN WITH A TITLE PAGE.

          On a phone this block — eyebrow, H1, blurb, then the four stage chips —
          was ~248px of chrome ABOVE the session card, and the card then spent
          another ~290px on its own heading, statistics and explanation. Measured
          at 375px: the question itself did not begin until y = 695 on a 780px
          screen, so a learner opened the practice, scrolled a whole screen, and
          only then met the thing they came to do.

          The reading stage keeps the title and the blurb (it is a page you read);
          the practice stage keeps the NAME and the STEP, one line each, and
          everything else is the question. The H1 stays in the document for
          assistive technology, and the stage nav is replaced by the same fact in
          a compact form (step 2 of 4) with a way back to the lesson. */}
      {showing === "read" ? (
        <>
      <p className="eyebrow">{t(`subj.${c.subject}`)} · {ctitle(lang, c.id)}</p>
      <h1>{ctitle(lang, c.id)}</h1>
      <p className="lead">{cblurb(lang, c.id)}</p>
      <p className="small muted swahili-draft-note" style={{ margin: "0 0 10px" }}>
        {teachLang === "bn" ? (
          <span lang="bn">{ui.draftNoticeBn}</span>
        ) : teachLang === "id" ? (
          <span lang="id">{ui.draftNoticeId}</span>
        ) : teachLang === "vi" ? (
          <span lang="vi">{ui.draftNoticeVi}</span>
        ) : teachLang === "am" ? (
          <span lang="am">{ui.draftNoticeAm}</span>
        ) : teachLang === "ha" ? (
          <span lang="ha">{ui.draftNoticeHa}</span>
        ) : teachLang === "hi" ? (
          <span lang="hi">{ui.draftNoticeHi}</span>
        ) : teachLang === "ar" ? (
          <span lang="ar">{ui.draftNoticeAr}</span>
        ) : teachLang === "es" ? (
          <>
            <span lang="es">{ui.draftNoticeEs}</span>{" "}
            <span lang="en">{ui.draftNoticeEsEn}</span>
          </>
        ) : teachLang === "pt" ? (
          <>
            <span lang="pt">{ui.draftNoticePt}</span>{" "}
            <span lang="en">{ui.draftNoticePtEn}</span>
          </>
        ) : teachLang === "sw" ? (
          <span lang="sw">{ui.draftNoticeSw}</span>
        ) : teachLang === "fr" ? (
          <>
            <span lang="fr">{ui.draftNoticeFr}</span>{" "}
            <span lang="en">{ui.draftNoticeFrEn}</span>
          </>
        ) : (
          <>
            <span lang="sw">{ui.draftNoticeSw}</span>{" "}
            <span lang="en">{ui.draftNoticeEn}</span>
            <br />
            <span lang="fr">{ui.draftNoticeFr}</span>{" "}
            <span lang="en">{ui.draftNoticeFrEn}</span>
            <br />
            <span lang="pt">{ui.draftNoticePt}</span>{" "}
            <span lang="en">{ui.draftNoticePtEn}</span>
            <br />
            <span lang="es">{ui.draftNoticeEs}</span>{" "}
            <span lang="en">{ui.draftNoticeEsEn}</span>
            <br />
            <span lang="ar">{ui.draftNoticeAr}</span>{" "}
            <span lang="en">{ui.draftNoticeArEn}</span>
            <br />
            <span lang="hi">{ui.draftNoticeHi}</span>{" "}
            <span lang="en">{ui.draftNoticeHiEn}</span>
            <br />
            <span lang="bn">{ui.draftNoticeBn}</span>{" "}
            <span lang="en">{ui.draftNoticeBnEn}</span>
            <br />
            <span lang="ha">{ui.draftNoticeHa}</span>{" "}
            <span lang="en">{ui.draftNoticeHaEn}</span>
            <br />
            <span lang="am">{ui.draftNoticeAm}</span>{" "}
            <span lang="en">{ui.draftNoticeAmEn}</span>
            <br />
            <span lang="id">{ui.draftNoticeId}</span>{" "}
            <span lang="en">{ui.draftNoticeIdEn}</span>
            <br />
            <span lang="vi">{ui.draftNoticeVi}</span>{" "}
            <span lang="en">{ui.draftNoticeViEn}</span>
          </>
        )}
      </p>
        </>
      ) : (
        <>
          <h1 className="visually-hidden">{ctitle(lang, c.id)}</h1>
          <div className="sess-head">
            <p className="sess-name">{ctitle(lang, c.id)}</p>
            <button type="button" className="sess-back small" onClick={() => setView("read")}>
              ← {t("path.read")}
            </button>
          </div>
          {/* WHERE THIS SITS IN THE FOUR STEPS, in one line and four blocks.
              The chips above are a table of contents on the reading page; while
              practising they are a status, and a status does not need four
              wrapping buttons. */}
          <div className="sess-step-row">
            <span className="sess-step-text">
              {fill(t("sess.stepOf"), { n: practiceStep, m: 4 })} · {t(practiceStepKey)}
            </span>
            <span className="sess-step-meter" aria-hidden="true">
              {[1, 2, 3, 4].map((n) => <i key={n} className={n <= practiceStep ? "on" : ""} />)}
            </span>
          </div>
        </>
      )}
      {/* THE CONTENT STATUS, ABOVE THE TEACHING BUT NOT IN FRONT OF IT.
          A learner is entitled to know whether the lesson in front of them has
          been signed off, and for which curriculum and language. It used to be a
          full card with a heading, a verdict and two paragraphs — four lines of
          caveat before the first sentence of teaching, which a learner reads as
          the page's main claim. The same facts are now one summary line with the
          detail behind it: the disclosure still opens, and nothing is hidden. */}
      <details className="card soft" data-content-state={pilotStatus.state} lang="en" style={{ marginBottom: 18, padding: "10px 14px" }}>
        <summary className="small" style={{ cursor: "pointer" }}>
          <strong>Pilot content status:</strong>{" "}
          {pilotStatus.state === "approved-for-pilot"
            ? "approved for this pilot"
            : pilotStatus.inScope
              ? "pilot candidate — not yet approved"
              : "outside the current pilot scope"}
        </summary>
        <p className="small muted" style={{ margin: "8px 0 0" }}>{pilotStatus.reasons[0]}</p>
        {pilotStatus.inScope && (
          <p className="small muted" style={{ margin: "6px 0 0" }}>
            This lesson is part of the proposed pilot pathway. It may be read and practised,
            but no subject teacher has reviewed it and it is not an approved course. Which
            curriculum and language it is proposed for is stated on the pilot pages, not
            assumed from the course you are enrolled in.
          </p>
        )}
      </details>

      {/* THE AUDIENCE IS STATED BEFORE THE TEACHING, IN THE LEARNER'S LANGUAGE.
          "General" here means a base lesson with no validated instructional
          stage, not a lesson suitable for every age. A stage-specific variant
          is named as such; no variant exists today, so a learner who declared
          a stage is told that the general lesson is being shown rather than
          being left to infer a fit that has never been reviewed. */}
      {plan && lessonChoice && (
        <p
          className="small muted"
          data-lesson-audience={lessonChoice.audience}
          data-lesson-audience-matched={lessonChoice.matched ? "true" : "false"}
          style={{ margin: "0 0 18px" }}
        >
          {lessonAudienceKey
            ? fill(t("stage.variantNote"), { stage: t(lessonAudienceKey) })
            : declaredStageKey
              ? fill(t("stage.generalNote"), { stage: t(declaredStageKey) })
              : t("stage.generalNoteUndeclared")}
        </p>
      )}

      {assignedDue !== null && (
        <p className="small" style={{ marginTop: -6, marginBottom: 14 }}>
          <span className="chip red">✎ {t("asg.setBy")}</span>{" "}
          <span className="muted">{fill(t("asg.due"), { date: dueLabel(lang, assignedDue) })}</span>
        </p>
      )}
      {showing === "read" && state?.profile?.learningStyle && (
        <p className="small muted" style={{ marginTop: -10, marginBottom: 14 }}> {t("onb.learningStyle")}: <strong>{state.profile.learningStyle === "reading-writing" ? t("ls.reading") : t(`ls.${state.profile.learningStyle}`)}</strong>
          {state.profile.board && <> · {t("onb.board")}: {state.profile.board}</>}
          {state.profile.exam && <> · {t("learn.exam")}: {state.profile.exam}</>}
        </p>
      )}

      {/* THE SUBJECT'S LESSON, HEARD FIRST — BEFORE ANY CARD ABOUT THE LEARNER.
          It used to sit below the evidence, prerequisites and study tools, so
          at 360 px the play button was at y=896 on a 740 px screen: the one
          control the lesson is built around was a screen and a half down. The
          audio is the teaching for this route, so it opens the page.

          ONE COMPONENT, FIVE SUBJECTS. The authored lesson carries its own
          subject, so there is no per-subject copy to fall behind. Maths is in
          the set for AUDIO ONLY: not one word of its lesson text changes. */}
      {showing === "read" && isAudioSubject(c.subject) && authoredLesson && audioFigure && hasRecordedAudio(teachLang) && hasRecordedLessonAudio(authoredLesson.subject, authoredLesson.conceptId, teachLang) && (
        <SubjectLesson lesson={authoredLesson} figure={audioFigure} lang={teachLang} />
      )}

      {/* Learning path: what you do next on this concept.
          READ STAGE ONLY. On the practice screen the same four steps are shown as
          one line and four blocks above (see `sess-step-row`) — four wrapping
          chips are a table of contents, and the practice screen is not a contents
          page. */}
      {showing === "read" && (
      // The first two chips are the page's two stages, so they SWITCH it; the
      // last two report the session's own progress. Everything below belongs
      // to exactly one of the stages.
      <nav aria-label={t("path.aria")} style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "14px 0 20px" }}>
        {(["lesson", "practise", "prove", "transfer"] as const).map((s, i) => {
          const done = stageDone[s];
          const label =
            <>{i + 1}. {s === "lesson" ? t("path.read") : s === "practise" ? t("path.practise") : s === "prove" ? t("path.prove") : transferable === false ? t("next.title.stretch") : t("path.transfer")}{done && " ✓"}</>;
          // THE TWO STAGES THAT ARE PAGES, AS BUTTONS. Read and Practise are
          // what this screen can SHOW, so they are the two a learner can press;
          // Prove and Transfer are what the session is doing, so they are the two
          // that report. `aria-pressed` is what says which one is on screen —
          // the `.on` class is the same fact for a sighted learner.
          const tab = s === "lesson" ? "read" as const : s === "practise" ? "practise" as const : null;
          if (!tab) {
            return (
              <span key={s} className={`chip ${stageActive[s] ? "on" : ""} ${done ? "ok" : ""}`}>
                {label}
              </span>
            );
          }
          return (
            <button
              key={s}
              type="button"
              className={`chip ${showing === tab ? "on" : ""} ${done ? "ok" : ""}`}
              aria-pressed={showing === tab}
              onClick={() => setView(tab)}
            >
              {label}
            </button>
          );
        })}
      </nav>
      )}

      {/* THE FOUR DOORS INTO THIS IDEA, BEFORE THE LONG READ.
          The lesson already had a live worked example and real practice, but
          they sat below several screens of prose; a learner could leave without
          knowing they existed. This panel is navigation, not a replacement for
          the teaching: every door stays inside this lesson. Provider search
          links were removed rather than relabelled as recommendations. */}
      {showing === "read" && (
        <LessonStudyTools
          conceptId={conceptId}
          subject={c.subject}
          onPractise={() => setView("practise")}
        />
      )}

      {/* THE SAME LESSON IN THE MODES A CHILD ACTUALLY USES. A paced, narrated
          walkthrough, a flashcard deck built from the lesson's own questions,
          and one quick check — before the long read, so a learner who will not
          read four screens of prose still meets the idea. It is generated from
          the authored lesson (lib/lesson-storyboard), not a substitute for it. */}
      {showing === "read" && studio && (
        <LessonStudio studio={studio} />
      )}

      {/* ── STAGE ONE: READ ─────────────────────────────────────────────────
          What OpenMind knows here, the lesson, the teach-back, the traps and the
          evidence. Nothing on this stage is the session, so nothing here
          competes with a question. The learner-notes board that used to sit at
          the foot of this stage is gone — see the note beside the actions row. */}
      {showing === "read" && (
        <>
      {/* THE READ, ALL OF IT ON SCREEN. Batch 41 makes reading the primary
          path: on the audio-subject lessons the full authored reading is
          laid out without pressing Next, alongside the spoken-frame transcript
          in the audio card. A concept with no authored lesson was already
          flat; it stays flat. */}
      <LessonSteps
        flat={!authoredLesson || isAudioSubject(c.subject)}
        lang={taughtHere ? teachLang : "en"}
        labels={[
          "Start here",
          "What this builds on",
          "See it",
          "The idea",
          "Worked example",
          "Try it with me",
          "Where it goes wrong",
          "Recap",
          "Your check",
        ]}
      >
      <LessonStep index={0}>
      {/* STATUS FIRST (§concept page): what OpenMind actually knows here,
          before the lesson text. Four dimensions and an honest dash, from the
          ledger — so a learner who has never been measured on transfer is told
          that, rather than shown an empty meter that reads as a failure. */}
      <section className="card" style={{ marginBottom: 18 }} aria-label={t("ev.eyebrow")}>
        <p className="eyebrow" style={{ margin: 0 }}>
          <span className="no">◍</span> {t("ev.eyebrow")} · {ctitle(lang, conceptId)}
        </p>
        {knowledge === null ? (
          <p className="small muted" style={{ margin: "6px 0 0" }}>{t("common.loading")}</p>
        ) : (
          <div style={{ marginTop: 6 }}>
            <Dims rows={knowledge} />
          </div>
        )}
      </section>

      {/* WHAT THIS BUILDS ON, WITH THE REASON EACH ONE MATTERS.

          This was one muted line of links — "Prerequisites: Fractions · Place
          value" — which tells a learner nothing they can act on. A prerequisite
          is a claim about what this idea needs, so each one now carries its own
          one-line explanation and its own link: if a learner is lost here, this
          section is where they find out which earlier idea to go and fix, in the
          same words the earlier lesson opens with. */}
      {prereqs.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={t("learn.buildsOn")}>
          <p className="eyebrow" style={{ margin: 0 }}>{t("learn.buildsOn")}</p>
          <ul className="lesson-list">
            {prereqs.map((p) => (
              <li key={p}>
                <Link href={`/learn/${subject}/${p}`}>{ctitle(lang, p)}</Link>
                <span className="small muted"> — {cblurb(lang, p)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* THE FORWARD HALF OF THE PATH. Prerequisites answer "what do I need?";
          this answers "where does this lead?", with the same one-line reason
          beside each link so a learner can choose the next idea rather than
          guessing from a title. */}
      {nextSteps.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={t("learn.leadsTo")}>
          {/* A MAP, NOT THE NEXT ACTION. This card used to be headed "Next" and
              listed the course's following concepts, so a learner read it as a
              fourth recommendation beside Home's card and the lesson's own next
              topic. It answers "where does this lead", which is useful and is
              not today's decision — the one next action stays canonical. */}
          <p className="eyebrow" style={{ margin: 0 }}>{t("learn.leadsTo")}</p>
          <ul className="lesson-list">
            {nextSteps.map((n) => (
              <li key={n.id}>
                <Link href={`/learn/${n.subject}/${n.id}`}>{ctitle(lang, n.id)}</Link>
                <span className="small muted"> — {cblurb(lang, n.id)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* THE LESSON, THEN A WORKED EXAMPLE — "I do" before "you do".

          It used to be one paragraph of prose and then straight to the session,
          so the first item a learner met was also the first one they had to do
          unaided, and the reading stage asked them to EXPLAIN the idea before
          they had answered anything about it (the teach-back box used to live
          here; it is below the session result now). The order this page follows
          is the one a classroom uses: the idea in words, one item worked in
          full, the misconceptions to watch for, then practice. */}
      {/* WHAT THE LESSON IS FOR, BEFORE THE LESSON.

          A learner opening a concept is asking "what will I be able to do?", and
          a topic name does not answer it. The objective is action-first and comes
          from the authored plan (lib/lesson-plans.ts), so it is written for this
          concept rather than generated from its title. */}
      {/* WHAT LANGUAGE THIS LESSON IS IN, SAID BEFORE IT IS READ.

          A learner who chose Urdu gets translated buttons, a translated concept
          title and a translated misconception name — and then four paragraphs of
          English. Nothing on this page said so, and the one honest sentence that
          exists (`lq.teachNote`, authored in all fifteen dictionaries) rendered
          only inside the language picker on /access, a screen a learner may
          never open: the interface claimed a localisation the teaching does not
          have. It is printed here, above the first English paragraph, in the
          reader's own language.

          THREE SENTENCES, chosen by MEASUREMENT, and the third is the one this
          file now earns: where a COMPLETE translation of this concept's plan
          exists (`teachingLanguages`, from lib/lesson-plans-intl), the learner
          is told the lesson is in their language and that the PRACTICE is still
          English — because the questions and their explanations are generated
          from the English bank, and a learner who is told otherwise will think
          their language is broken rather than the coverage incomplete. Where no
          translation exists, `namesNatively` asks the dictionaries whether this
          language really has the 135 titles, so a language added later with no
          vocabulary is told the stronger true thing rather than inheriting a
          claim it does not meet. English readers see nothing: the teaching IS
          their language. */}
      {teachLang !== "en" && (
        <p className="small muted lang-note" role="note" style={{ margin: "0 0 16px" }}>
          {t(taughtHere
            ? "lq.teachNoteLesson"
            : namesNatively(lang) ? "lq.teachNote" : "lq.teachNoteAll")}
        </p>
      )}

      {plan && (
        <section className="card plan-objective" style={{ marginBottom: 18 }} aria-label={t("plan.can")}>
          <p className="eyebrow" style={{ margin: 0 }}>{t("plan.can")}</p>
          {/* THE AUTHORED OBJECTIVES, ONCE. This card is the lesson's opening
              statement; the authored block used to print its own "By the end
              you can" heading further down the same page, which the usability
              test read as the same section twice. The authored block now omits
              its objectives on this page and they appear here instead — the
              lesson's own words, not a summary of them. */}
          {authoredLesson && authoredLesson.objectives.length > 0 ? (
            <ul className="reading lesson-lead" style={{ margin: "10px 0 0", paddingInlineStart: 20 }}>
              {authoredLesson.objectives.map((objective) => (
                <li key={objective.statement} style={{ marginTop: 4 }}>{objective.statement}</li>
              ))}
            </ul>
          ) : (
            <p className="reading lesson-lead" style={{ marginBottom: 0 }}>{plan.objective}</p>
          )}
        </section>
      )}

      {/* START HERE — THE INTUITION BEFORE THE TERMINOLOGY.

          A definition landing on a learner who has no picture for it is a
          sentence to memorise. The plan's intuition is a concrete situation the
          idea already lives in (a lift in an underground car park; three bags and
          five weights on a balance), so the formal paragraph after it has
          something to attach to. */}
      {(authoredLesson || plan) && (
        <section className="card" style={{ marginBottom: 18 }} aria-label={t("plan.start")}>
          <p className="eyebrow" style={{ margin: 0 }}>{t("plan.start")}</p>
          {authoredLesson ? (
            <>
              <p className="reading lesson-text" style={{ marginTop: 10 }}>{authoredLesson.introduction.hook}</p>
              <p className="reading lesson-text" style={{ marginTop: 10 }}>{authoredLesson.introduction.why}</p>
            </>
          ) : (
            <p className="reading lesson-text" style={{ marginTop: 10 }}>{plan?.intuition}</p>
          )}
        </section>
      )}
      </LessonStep>

      <LessonStep index={1}>
      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-prior"]}
          language={teachLang}
        />
      )}
      </LessonStep>

      <LessonStep index={2}>
      {/* THE PICTURE, WHERE THE IDEA NEEDS ONE.

          A figure is carried by the PLAN rather than by the page, because only
          the author of the teaching knows which relationship prose has to
          assert and a drawing can show: the direction of a negative jump, what
          "both sides" looks like, the atom counts on each side of an equation.
          A diagram beside every lesson would be decoration, and decoration
          teaches a learner to skip pictures.

          THIS COMES BEFORE THE LEARNING MAP. The map is boxes and arrows about
          the order of ideas, not a picture of the science; the first version
          put it above the subject figure, so the first thing a learner saw on
          "Chemical equations" was three rectangles and the actual particle
          diagram was below the whole explanation. The figure is the teaching
          image and gets the first position; the map follows it.

          The caption is not optional and not decorative. The SVG is
          `aria-hidden` (it repeats what the lesson says, in shapes), so the
          sentence under it is where the point is actually stated — for a
          screen-reader user, for a greyscale print, and for the learner who
          looks at the picture and does not know what to notice. */}
      {/* ONE OWNER PER KIND, NOT ONE FIGURE PER LESSON. This used to suppress
          the plan's drawing whenever ANY authored block had one, so adding the
          depreciation plot to financial mathematics would have removed the
          compound-growth flow above it. The authored lesson takes over only
          when it draws the SAME kind of picture; two different drawings teach
          two different things, and a learner is not served by deleting one. */}
      {plan?.figure && !authoredLesson?.representations.some((block) =>
        block.figure?.spec.kind === plan.figure?.spec.kind
      ) && (
        <LessonPlanFigure spec={plan.figure.spec} caption={plan.figure.caption} />
      )}

      {/* EVERY LESSON SHOWS WHERE IT SITS — AFTER its own science figure. This
          map is about the learning path rather than the science, and its caption
          says so; it answers "what does this assume, and what next?". */}
      <LessonMap conceptId={conceptId} />
      {/* A picture states the idea; a model lets the learner test it. Rendered
          only where the plan names one, so no other lesson gains a control that
          has nothing to do. */}
      {/* A WORKED-ON-SCREEN ROUTE THROUGH THE SAME IDEA, where a real one
          exists. This is a LINK rather than an embedded player: an iframe from a
          third party can be blocked, can fail silently, and leaves a blank box
          where teaching was promised — while a link opens the source's own page
          and says whose work it is before the learner taps it. */}
      {/* EVERY MODEL SITS IN THE SAME FRAME: what you are learning to do, a
          prediction to commit to BEFORE the interaction, the interaction, and
          what the model cannot show. The frame's content is per CONCEPT, not per
          model, because the number line teaches tens for place value, tenths for
          decimals and direction for negatives. A model with no authored frame is
          rendered bare rather than given an invented objective — that gap is a
          defect the coverage register reports, not something to paper over. */}
      {lessonModel && (
        <ModelShell conceptId={conceptId} model={lessonModel}>
          {lessonModel === "fraction-model" && <FractionModel />}
          {lessonModel === "circuit-model" && <CircuitModel />}
          {lessonModel === "atom-model" && <AtomModel />}
          {lessonModel === "cell-model" && <CellModel />}
          {lessonModel === "search-model" && <SearchModel />}
          {lessonModel === "factor-model" && <FactorModel />}
          {lessonModel === "number-line-model" && <NumberLineModel conceptId={conceptId} />}
          {lessonModel === "fraction-line-model" && <FractionLineModel />}
          {lessonModel === "fraction-ops-model" && <FractionOpsModel />}
        </ModelShell>
      )}

      {/* A PUPIL WHO HAS FORGOTTEN THIS TRIES IT FROM MEMORY FIRST.

          The serve already stages a due concept as a retrieval, but the read stage
          looked identical to every other learner's: they read the whole lesson and
          only then met the check. Retrieval before re-reading is the intervention the
          mandate's "forgotten knowledge" situation names, so the lesson now opens on
          the review item the lesson itself authored, asks for an answer from memory,
          and then teaches.

          `plan.finishIt` ("Finish it in your head first, then check.") and
          `plan.rest` are the existing translated strings — no new keys, so no
          language falls back to English to say it. It is a PROMPT, not a mark:
          nothing here is graded or written to the record, which is why it can sit
          above the teaching at all. */}
      {faded && authoredLesson?.retrieval?.[0] && (
        <div className="card" style={{ marginBottom: 18 }}>
          <p className="eyebrow">{t("skill.recall")}</p>
          <p className="reading lesson-lead" style={{ marginBottom: 6 }}>
            {t("plan.finishIt")}
          </p>
          <p className="reading lesson-text" style={{ marginBottom: 10 }}>
            {authoredLesson.retrieval[0].prompt}
          </p>
          {recalled ? (
            <p className="reading lesson-text">{authoredLesson.retrieval[0].answer}</p>
          ) : (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {/* THE ATTEMPT COMES FIRST. "Show me" beside a recall prompt is
                  a re-read, not a retrieval attempt: the learner can open it
                  having thought of nothing. Typing something first — even a
                  guess — is the minimum that makes the reveal a check. */}
              <input
                className="input"
                value={recallDraft}
                onChange={(e) => setRecallDraft(e.target.value)}
                aria-label={t("plan.rest")}
                style={{ maxWidth: 280 }}
              />
              <button
                className="btn ghost small"
                disabled={recallDraft.trim() === ""}
                onClick={() => setRecalled(true)}
              >
                {t("plan.rest")}
              </button>
            </div>
          )}
        </div>
      )}

      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-representations"]}
          language={teachLang}
        />
      )}
      </LessonStep>

      <LessonStep index={3}>
      {/* THE IDEA, WITH ITS FIRST SENTENCE AS THE CLAIM.

          Every authored lesson opens with the sentence that states the whole
          thing ("Linear search checks each item — works on anything, slow on big
          data."); the sentences after it are the working. Rendered as one block
          they read as a wall, and the wall is why a lesson gets skimmed. The
          first sentence is set as a lead and the rest as the explanation, which
          is structure from the text we have rather than a heading invented over
          it.

          WITH A PLAN, EACH IDEA IS ITS OWN PARAGRAPH. That is the difference
          between teaching an idea and mentioning it: 3–6 paragraphs, in the order
          the idea has to land, instead of two-to-four sentences doing all of it at
          once. Concepts without a plan keep the split-prose rendering below, so
          nothing regressed into an empty card. */}
      <div className="card" id="lesson-idea" style={{ marginBottom: 18 }}>
        <p className="eyebrow">{t("learn.idea")}</p>
        {/* A NON-DEFAULT ROUTE COMES FIRST, AHEAD OF THE AUTHORED LESSON.

            An authored lesson is the DEFAULT route through its concept — the
            fuller one, with diagnosis and guided practice around it. But it is
            still one explanation, and on `fractions` it overrode the plan
            entirely: the authored route for a struggling learner existed and
            could never render, which is exactly the dead card this project has
            been bitten by before (`coordinates`' repair, `fractions`' note). The
            route replaces the TEACHING while the authored lesson keeps the
            stages around it. */}
        {ideaRoute && ideaRoute.route !== "default" ? (
          <>
            <p className="reading lesson-lead">{ideaRoute.idea[0]}</p>
            {ideaRoute.idea.slice(1).map((para, i) => (
              <p key={i} className="reading lesson-text">{para}</p>
            ))}
          </>
        ) : authoredLesson ? (
          <>
            {authoredLesson.explanation.map((section) => (
              <section key={section.heading} style={{ marginBottom: 14 }}>
                <p className="reading lesson-lead" style={{ marginBottom: 6 }}>{section.heading}</p>
                {section.paragraphs.map((para, i) => (
                  <p key={i} className="reading lesson-text">{para}</p>
                ))}
              </section>
            ))}
          </>
        ) : planSections.length > 0 ? (
          <div className="lesson-sections">
            {planSections.map((section, i) => (
              <section className="lesson-section" key={i}>
                <div className="lesson-section-head">
                  <span className="lesson-section-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="lesson-section-title">{section.headingKey ? t(section.headingKey) : section.heading}</h3>
                </div>
                {section.body.map((para, j) => (
                  <p key={j} className="reading lesson-text">{para}</p>
                ))}
                {section.formula && (
                  <div className="lesson-formula" aria-label={t("lesson.formula")}>
                    <code>{section.formula}</code>
                  </div>
                )}
                {section.table && (
                  <div className="lesson-table-wrap">
                    <table className="lesson-table">
                      <thead>
                        <tr>{section.table.columns.map((column) => <th key={column}>{column}</th>)}</tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                    {section.table.caption && <p className="small muted">{section.table.caption}</p>}
                  </div>
                )}
                {section.steps && (
                  <ol className="lesson-steps">
                    {section.steps.map((step, j) => <li key={j}>{step}</li>)}
                  </ol>
                )}
              </section>
            ))}
          </div>
        ) : plan ? (
          (() => {
            // WHICH OF THE AUTHORED ROUTES THIS LEARNER READS, from their own
            // evidence — the same record the panel below prints, so the lesson
            // and the evidence cannot disagree. A plan with no alternates, or a
            // learner with fewer than three answers, gets the authored default:
            // the selector can only ever return teaching somebody wrote.
            const { idea } = ideaRouteFor(plan, evidence);
            return (
              <>
                <p className="reading lesson-lead">{idea[0]}</p>
                {idea.slice(1).map((para, i) => (
                  <p key={i} className="reading lesson-text">{para}</p>
                ))}
              </>
            );
          })()
        ) : (
          (() => {
            const cut = c.lesson.indexOf(". ");
            const head = cut > 0 ? c.lesson.slice(0, cut + 1) : c.lesson;
            const rest = cut > 0 ? c.lesson.slice(cut + 2) : "";
            return (
              <>
                <p className="reading lesson-lead">{head}</p>
                {rest && <p className="reading lesson-text">{rest}</p>}
              </>
            );
          })()
        )}
        <p style={{ margin: "10px 0 0" }}>
          <SpeakButton
            text={plan ? [plan.intuition, ...ideaRouteFor(plan, evidence).idea].join(" ") : c.lesson}
            lang={taughtHere ? teachLang : "en"}
          />
        </p>
        {(() => {
          const culture = state?.profile.examples ?? "neutral";
          const ex = exampleFor(conceptId, culture);
          if (!ex || culture === "neutral") return null;
          return <p className="small muted" style={{ marginTop: 8 }}> {t("learn.think")}: {t(ex)}.</p>;
        })()}
      </div>

      {/* THE LESSON OPENS WHERE THIS LEARNER IS.

          Two learners arriving at one concept do not need the same lesson, and
          until this block existed they got exactly the same one: the plan, the
          worked example and the traps, whoever was reading — while the repair
          for a learner's actual mistake appeared only AFTER they made it again
          in the practice. That is the wrong way round. `currentSlip` is the
          product's one rule for "this belief is still live", and
          `lib/repair.ts` already holds the contrast pair written for it, so the
          branch is the same teaching the wrong-answer card shows, moved to the
          front where it can stop the mistake instead of explaining it afterwards.

          NOTHING IS INVENTED for a slip nobody has written a repair for:
          `repairFor` answers null outside the authored set and this section is
          skipped, so that learner reads the lesson it always had. Which slips
          are covered is a content number, not a claim — every concept in the
          pilot today, and `npm run verify` measures that half of it.

          It sits BEFORE the practice door on purpose: a repair shown after the
          questions is the card that already existed. */}
      {plan?.terms && plan.terms.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label="Terms">
          <p className="eyebrow" style={{ margin: 0 }}>Terms</p>
          <dl className="lesson-terms">
            {plan.terms.map((term) => (
              <div key={term.term}>
                <dt>{term.term}</dt>
                <dd className="small muted">{term.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {liveRepair && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={t("lesson.slipTitle")}>
          <p className="eyebrow" style={{ margin: 0 }}>
            <span className="no">!</span> {t("lesson.slipTitle")}
          </p>
          <p className="small muted" style={{ margin: "6px 0 12px" }}>{t("lesson.slipLead")}</p>
          <RepairCard plan={liveRepair} />
          <p className="small muted" style={{ margin: "12px 0 0" }}>
            {slipToGo && (
              <><strong>{fill(t("lesson.slipProgress"), { done: slipToGo.clean, need: slipToGo.need })}</strong>{" — "}</>
            )}
            {t("lesson.slipClears")}
          </p>
        </section>
      )}

      {/* AND WHEN THE REPAIR HELD. `retiredSlip` is `currentSlip` answering null
          after REPAIR_STREAK clean answers — the same three the serve and the
          next-step engine use — so this line cannot claim a repair the record
          does not support. */}
      {retired && (
        <p className="small muted" style={{ margin: "0 0 18px" }}>
          <strong>{mcName(lang, retired.id, MISCONCEPTIONS_BY_ID[retired.id]?.name ?? retired.id)}</strong>
          {" — "}{t("lesson.slipRetired")}
        </p>
      )}

      <ListenFirst
        lesson={plan ? [plan.intuition, ...plan.idea].join(" ") : c.lesson}
        lang={taughtHere ? teachLang : "en"}
      />
      </LessonStep>

      <LessonStep index={4}>
      <div id="lesson-worked">
        <LessonWorkedExample conceptId={conceptId} />
      </div>

      {/* AUTHORED EXAMPLES, WHERE THE CONCEPT NEEDS MORE THAN ONE. The live
          example above comes from the bank and proves the method on a real item;
          these are written for the lesson and each step says WHY. */}
      {/* ONE SET OF WORKED EXAMPLES, NOT TWO. Every concept has both a plan
          (possibly supplemental) and an authored lesson; the authored examples
          carry a WHY on every move, so where that lesson exists its examples are
          the ones rendered. The plan's list remains for a concept with no
          authored lesson, which is the only case where it adds teaching. */}
      {!authoredLesson && plan?.workedExamples && plan.workedExamples.length > 0 && (
        <section className="card" style={{ marginBottom: 18 }} aria-label={t("worked.more")}>
          <p className="eyebrow" style={{ margin: 0 }}>{t("worked.more")}</p>
          {plan.workedExamples.map((ex, i) => (
            <div key={i} style={{ marginTop: 14 }}>
              <p style={{ margin: 0, fontWeight: 650 }}>{i + 1}. {ex.prompt}</p>
              <ol className="small" style={{ margin: "8px 0 0 18px" }}>
                {ex.steps.map((step, j) => <li key={j} style={{ marginBottom: 4 }}>{step}</li>)}
              </ol>
              <p className="small" style={{ margin: "8px 0 0" }}><strong>Answer:</strong> {ex.answer}</p>
            </div>
          ))}
        </section>
      )}

      {/* THE AUTHORED LESSON'S OWN WORKED EXAMPLES, WITH A REASON PER MOVE.
          The plan's examples list the moves; the contract requires the WHY, and
          without this block the authored lessons' reasoning was never rendered:
          the page showed a generated item and a plan whose examples belong to a
          different explanation. A learner reading the authored lesson now sees
          the examples written for it, each step naming why the move is valid. */}
      {/* ONE WORKED EXAMPLE OPEN, THE REST ONE TAP AWAY. The first shows the
          method end to end; the second and third apply it to another case, so
          three of them at full length is the same method three times before the
          learner has tried it. The heading says how many are folded, and each
          keeps its every step and its WHY. */}
      {authoredLesson && authoredLesson.workedExamples.length > 0 && (
        <section className="card" style={{ marginBottom: 18 }} aria-label={t("worked.more")}>
          <p className="eyebrow" style={{ margin: 0 }}>{t("worked.more")}</p>
          {authoredLesson.workedExamples.slice(0, 1).map((ex) => (
            <div key={ex.id} style={{ marginTop: 14 }}>
              <p style={{ margin: 0, fontWeight: 650 }}>1. {ex.prompt}</p>
              <ol className="small" style={{ margin: "8px 0 0 18px" }}>
                {ex.steps.map((step, j) => (
                  <li key={j} style={{ marginBottom: 8 }}>
                    <span>{step.move}</span>
                    <span className="muted" style={{ display: "block", marginTop: 2 }}>Why: {step.why}</span>
                  </li>
                ))}
              </ol>
              <p className="small" style={{ margin: "8px 0 0" }}><strong>Answer:</strong> {ex.answer}</p>
            </div>
          ))}
          {authoredLesson.workedExamples.length > 1 && (
            <details className="lesson-reference" style={{ marginTop: 10 }}>
              <summary className="lesson-reference-summary">
                {authoredLesson.workedExamples.length - 1} more worked example
                {authoredLesson.workedExamples.length - 1 === 1 ? "" : "s"}
              </summary>
              {authoredLesson.workedExamples.slice(1).map((ex, i) => (
                <div key={ex.id} style={{ marginTop: 14 }}>
                  <p style={{ margin: 0, fontWeight: 650 }}>{i + 2}. {ex.prompt}</p>
                  <ol className="small" style={{ margin: "8px 0 0 18px" }}>
                    {ex.steps.map((step, j) => (
                      <li key={j} style={{ marginBottom: 8 }}>
                        <span>{step.move}</span>
                        <span className="muted" style={{ display: "block", marginTop: 2 }}>Why: {step.why}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="small" style={{ margin: "8px 0 0" }}><strong>Answer:</strong> {ex.answer}</p>
                </div>
              ))}
            </details>
          )}
        </section>
      )}

      {/* "WE DO" — THE SAME ITEM, FADED.

          A worked example teaches a method by showing it whole; the next step is
          one the learner starts and does not finish, which is where the method
          actually transfers. Only plans carry this stage, because it is the plan
          that says the concept is ready for it. */}
      </LessonStep>

      <LessonStep index={5}>
      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-guided"]}
          language={teachLang}
        />
      )}
      {plan && !authoredLesson && <LessonWorkedExample conceptId={conceptId} mode="guided" />}
      </LessonStep>

      <LessonStep index={6}>
      {/* WHERE THIS GOES WRONG — the authored traps, then the named
          misconceptions.

          The named misconception says WHAT the learner does ("bigger denominator
          = bigger slice"); the authored trap adds WHY it fails, because a rule a
          learner cannot see through is one they have to memorise. Both are kept:
          the names are what the evidence panel and the teacher's view refer to,
          and they are translated into every language the product ships. */}
      {plan && !authoredLesson && plan.traps.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={t("plan.traps")}>
          <p className="eyebrow" style={{ margin: 0 }}><span className="no">!</span> {t("plan.traps")}</p>
          {plan.traps.map((trap, i) => (
            <div key={i} style={{ margin: "10px 0 0" }}>
              <p style={{ margin: 0 }}><strong>{trap.move}</strong></p>
              <p className="small muted" style={{ margin: "2px 0 0" }}>{trap.why}</p>
            </div>
          ))}
        </section>
      )}

      {!authoredLesson && c.misconceptions && c.misconceptions.length > 0 && (
        <div className="card soft" style={{ marginBottom: 18 }}>
          <p className="eyebrow"><span className="no">!</span> {t("res.misconceptions")}</p>
          {c.misconceptions.map((mid) => {
            const m = MISCONCEPTIONS_BY_ID[mid];
            if (!m) return null;
            // A language with no `mcp.<id>` line gets the translated NAME and
            // nothing under it, rather than an English paragraph under a
            // translated heading (lib/content-i18n#mcCoaching).
            const coach = mcCoaching(lang, mid, m.coaching);
            return (
              <div key={mid} style={{ margin: "8px 0" }}>
                <strong>{mcName(lang, mid, m.name)}</strong>
                {coach !== "" && (
                  <p className="small muted" style={{ margin: "2px 0 0" }}>{coach}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-misconceptions"]}
          language={teachLang}
        />
      )}
      </LessonStep>

      <LessonStep index={7}>
      {/* THE ONE THING THIS STAGE ASKS FOR. Everything above is reading, and a
          reading stage that ends without a door to the practice is how a learner
          reads the lesson, feels informed, and leaves. It is also the "we do"
          hand-off: the worked example has just shown one, this starts one they
          answer with the hint ladder beside it. */}
      {/* THE CONTENT-PLATFORM SLICE. For a concept with an authored plan, this
          adds only the interactive activities; the prose and the live worked
          example above are already the lesson. For a concept with no plan (the
          computing slice), the document is the lesson and the full block
          sequence is rendered. Nothing here is recorded as evidence, and the
          draft review state is printed rather than implied away. External
          resource and source-list blocks are deliberately not rendered: every
          lesson is self-contained text plus its own activities. */}
      {platformLesson && (
        <LessonView doc={platformLesson} activitiesOnly={Boolean(plan)} />
      )}

      {!authoredLesson && plan?.recap && plan.recap.length > 0 && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label="Recap">
          <p className="eyebrow" style={{ margin: 0 }}>Recap</p>
          <ul className="lesson-list" style={{ marginTop: 8 }}>
            {plan.recap.map((line, i) => <li key={i}>{line}</li>)}
          </ul>
        </section>
      )}

      {/* THE AUTHORED LESSON'S REFERENCE HALF, ON THE RECAP STEP: the transfer
          challenge, spaced retrieval, the three things to keep and the honest
          provenance. The teaching-facing halves (prior knowledge, the picture,
          the wrong moves, guided practice, the check) sit on their own steps. */}
      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-transfer", "lesson-retrieval", "lesson-summary", "lesson-about"]}
          language={teachLang}
        />
      )}
      {authoredLesson?.conceptId === "probability-basics" && (
        <>
          <ProbabilityVennActivity learnerId={state?.profile?.id ?? null} />
          <ProbabilityTreeActivity learnerId={state?.profile?.id ?? null} />
          <ProbabilitySimulation />
        </>
      )}
      {authoredLesson?.conceptId === "tree-diagrams" && (
        <ProbabilityTreeActivity
          key="tree-diagrams"
          learnerId={state?.profile?.id ?? null}
          spec={TREE_DIAGRAM_ACTIVITY}
        />
      )}

      {/* The source section is rendered by this route's server layout, so the
          catalogue does not enter this client bundle. */}

      </LessonStep>

      <LessonStep index={8}>
      {authoredLesson && (
        <AuthoredLessonReading
          lesson={authoredLesson}
          learnerId={state?.profile?.id ?? null}
          showObjectives={false}
          only={["lesson-assessment"]}
          language={teachLang}
        />
      )}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: plan ? 8 : 20 }}>
        <button className="btn" onClick={() => setView("practise")}>
          {t("worked.next")} →
        </button>
      </div>

      {/* WHERE IT IS USED NEXT, AND WHO WROTE THIS.

          Two facts a learner is entitled to. The first stops a concept being an
          island — "this is the thing gradients were built on" is why the effort
          is worth it. The second is the honesty rule from the content strategy:
          a lesson written by the team and never read by a subject teacher says
          so ON THE SCREEN, not only in a document, because the screen is where a
          learner decides how much to trust it. */}
      {plan && (
        <p className="small muted" style={{ margin: "0 0 20px" }}>
          {plan.usedFor}{" "}
          <span className="tag">{t(plan.review === "subject-reviewed" ? "plan.reviewed" : "plan.unreviewed")}</span>
        </p>
      )}

      {evidence && (
        <section className="card soft" style={{ marginBottom: 18 }} aria-label={t("ev.eyebrow")}>
          <p className="eyebrow" style={{ margin: 0 }}>
            {t("ev.eyebrow")} · {ctitle(lang, conceptId)}
          </p>
          {evidence.attempts === 0 ? (
            <p className="small muted" style={{ margin: "6px 0 0" }}>{t("ev.none")}</p>
          ) : (
            <div className="small" style={{ marginTop: 6 }}>
              <p style={{ margin: "2px 0" }}>
                {t("sess.mastery")}: <strong className="mono">{Math.round(evidence.mastery * 100)}%</strong>{" "}
                <span className="muted">({t(`mm.${evidence.status === "untouched" || evidence.status === "new" ? "new" : evidence.status}`)})</span>
              </p>
              <p style={{ margin: "2px 0" }}>
                {t("ev.independent")}:{" "}
                <span className="mono">
                  {evidence.independentAsked > 0
                    ? `${Math.round((evidence.independentCorrect / evidence.independentAsked) * 100)}%`
                    : "—"}
                </span>
                {evidence.independentAsked === 0 && <span className="muted"> ({t("ev.notProven")})</span>}
              </p>
              <p style={{ margin: "2px 0" }}>
                {/* How the work was done, from the fold-owned count: `hintsUsed`
                    read the per-level tally the ledger does not carry, so this
                    line showed a learner who took help on every answer that
                    they had used none. */}
                {t("ev.answers")}: <span className="mono">{evidence.attempts}</span> · {t("ev.helped")}:{" "}
                <span className="mono">{evidence.hintedAnswers}</span>
                {evidence.lastSeen > 0 && (
                  <>
                    {" · "}{t("ev.lastSeen")}: {new Date(evidence.lastSeen).toLocaleDateString(localeFor(lang), { day: "numeric", month: "short", year: "numeric" })}
                  </>
                )}
              </p>
              {evidence.topMisconception && MISCONCEPTIONS_BY_ID[evidence.topMisconception] && (
                <p style={{ margin: "8px 0 0" }}>
                  <span className="tag">{t("ev.issue")}</span>{" "}
                  <strong>{mcName(lang, evidence.topMisconception, MISCONCEPTIONS_BY_ID[evidence.topMisconception].name)}</strong>
                  {mcCoaching(lang, evidence.topMisconception, MISCONCEPTIONS_BY_ID[evidence.topMisconception].coaching) !== "" && (
                    <>{" — "}{mcCoaching(lang, evidence.topMisconception, MISCONCEPTIONS_BY_ID[evidence.topMisconception].coaching)}</>
                  )}
                  {evidence.misconceptionHits >= 2 && (
                    <>
                      {" "}
                      <Link href="/mistakes" className="small">
                        {evidence.misconceptionHits}× → {t("err.eyebrow")}
                      </Link>
                    </>
                  )}
                </p>
              )}
            </div>
          )}
        </section>
      )}
      </LessonStep>
      </LessonSteps>
        </>
      )}

      {/* ── STAGE TWO: PRACTISE ─────────────────────────────────────────────
          The session, and only the session: the exercise header, the question
          and the tutor beside it. This is the screen the learner is meant to
          work on, so it gets the whole page rather than the bottom of one. */}
      {showing === "practise" && (
        <>
      {/* THE EXERCISE HEADER. Sticky, so the learner never loses which idea
          they are working on, which question of the set it is, or how long
          they have been at it — the three facts a paper sheet gives you for
          free and a web page usually does not. */}
      {!result && (
        <div className="qbar">
          <b>{ctitle(lang, c.id)}</b>
          {/* THE SUBJECT IS NOT REPEATED HERE. It was a fifth item in a bar that
              is sticky on a phone, where it wrapped the whole strip to four
              lines (measured at 375px: 154px of every screen, permanently, for a
              word that is in the page's own eyebrow and in the topbar breadcrumb
              twelve lines above). The three facts kept are the ones a learner
              cannot get anywhere else while scrolled into the working: where in
              the set they are, which stage this is, and how long they have been
              at it. */}
          <span className="where qof">{fill(t("sess.qOf"), { n: qOrdinal, m: target })}</span>
          {/* THE STAGE IS CLAIMED ONLY ONCE THE SERVE HAS SAID SO.
              `reframed` is the OPERATION's answer — did this serve really put
              the idea on a second surface, or fall back to a harder direct draw
              ("deeper work")? While the request is in flight the field is null,
              and the bar used to print "Transfer — same idea, unfamiliar
              wording" before anything had claimed it. A stage label that
              outruns its evidence is the defect this label exists to avoid, so
              nothing is said until the answer is in. */}
          {stage_ === "transfer" && reframed !== null && (
            <span className="where stage">{t(reframed ? "learn.transferStage" : "learn.deepenStage")}</span>
          )}
          <span className="clock" aria-label={t("sess.eyebrow")}>
            ⏱ {Math.floor(clock / 60000)}:{String(Math.floor(clock / 1000) % 60).padStart(2, "0")}
          </span>
          {/* THE TUTOR'S DOOR, IN THE BAR THAT IS ALREADY STICKY.
              Below 1,180px the panel is a drawer, and its floating button sat in
              the bottom-right corner — measured at 320px, `elementFromPoint` over
              the fourth answer option returned the floating "Ask the tutor" pill,
              so a learner reaching for D could press the tutor instead. A door in
              the sticky bar is always in the same place, covers nothing, and is
              the explicit "Get help" control the brief asks for. Only rendered
              while the session is running, because the bar is. */}
          <button type="button" className="qbar-tutor" onClick={() => setTutorOpen(true)}>
            <span aria-hidden="true">?</span> {t("learn.ask")}
          </button>
        </div>
      )}

      {/* THE WORK AREA: the question, with the tutor beside it. */}
      <div className="work">
        <div className="work-main">
      {/* THE QUESTION IS THE HEADER.

          This card used to open with a "Q LEARNING SESSION" eyebrow, a
          mastery / attempts / streak strip, and a paragraph explaining what a
          session is — then the reason strip, then the prompt. On a phone that
          was most of a screen of chrome above the thing the learner came to do,
          and the strip invited a provisional 14% to be read as a verdict. The
          position in the set stays in the sticky bar, the concept name in the
          line above, the adaptive reason in the disclosure, and everything else
          waits for the result screen, where before/after is the point. */}
      <div className="card" style={{ marginBottom: 18 }}>

        {err && <div className="feedback no" style={{ marginTop: 14 }}>{err}</div>}
        {sessErr && (
          <div className="feedback no" style={{ marginTop: 14 }}>
            {sessErr}{" "}
            <button className="btn ghost small" onClick={() => void start()}>{t("sess.eyebrow")}</button>
          </div>
        )}

        {/* THE CARD IS NEVER BLANK WHILE THE ITEM IS IN FLIGHT. Opening the
            session and serving the item are two requests on mount, so a learner
            who taps Practise straight after reading arrives before either has
            answered — and this card used to render NOTHING in that window: no
            prompt, no spinner, no sentence. On a slow connection that is a
            blank screen under a sticky bar, which reads as a broken practice
            stage rather than as an item being fetched. `npm run verify:ui`
            caught it as "the question is not visible beneath the bar"; the
            skeleton is the same fact said to the learner. */}
        {!result && !q && !err && <Loading lines={2} />}

        {result && (
          <div style={{ marginTop: 14 }}>
            <SessionResultPanel result={result} next={nextAction} onContinue={() => void startNext()} events={ledger ? ledger.events : null} />
            {/* TELL IT BACK — AFTER THE PRACTICE, WHICH IS WHERE AN EXPLANATION
                BELONGS. In the reading stage it asked a learner to explain an
                idea they had not yet used, so the box could only be filled by
                re-wording the paragraph above it. Once they have answered
                questions about it, an explanation is a real check on their own
                understanding — and it is not marked: see
                components/peer-teach.tsx and lib/peer-review.ts. */}
            <PeerTeach lesson={c.lesson} conceptTitle={ctitle(lang, c.id)} />
          </div>
        )}

        {!result && q && (
          <>
            {/* Why THIS question: the serve's own reason, the level of the item
                a learner is actually looking at, and — when the last answers
                slipped — the fact that support is right there. Showing the
                reason is the difference between "adaptive" and an unexplained
                difficulty swing. */}
            {why && !graded && (
              // COMPACT BY DEFAULT, AND STILL SAID IN FULL ON REQUEST. The strip
              // once printed the reason, the band, and a third sentence about
              // hints on every question — three lines of chrome above a
              // heading-size prompt. The level stays on the strip as a chip, and
              // the reason is one tap away: the adaptive decision is still
              // disclosed in full, because a learner is entitled to know why a
              // question was chosen, but it does not get to push the question
              // down the screen to say so.
              <details className="whyq">
                {/* THE STRIP IS ONE LINE AND THE SENTENCE IS BEHIND IT. The
                    reason used to live IN the summary, so the collapsed state
                    was still three wrapped lines of prose above the prompt —
                    the disclosure saved nothing until it was opened, and the
                    question started ~100px lower on a phone for it. The label
                    and the band stay on the strip (where the item sits is a
                    fact worth one glance); the reason, whether this item
                    actually checks the slip, and any scaffold are the detail
                    the learner asks for. */}
                <summary>
                  <span className="why-label">{t("target.why")}</span>
                  <span className="band">{fill(t("target.level"), { n: why.band })}</span>
                </summary>
                <p className="small why-reason" style={{ margin: "2px 0 0 22px" }}>
                  <span>{t(`target.${why.reason}`)}</span>{" "}
                  {/* AND WHETHER THIS ONE TESTS THE SLIP.
                      `repair` says the rung was lowered; it does not say the item
                      checks the belief, and the serve only sometimes finds one that
                      does. So the second sentence is printed only when the SERVE
                      reports `slipCheck` — the page never infers it from the reason,
                      because "this is built to catch your slip" is a claim about the
                      item and the learner is entitled to it being true. */}
                  {why.reason === "repair" && why.slipCheck && <span>{t("target.slipCheck")}</span>}
                </p>
                {why.scaffold && <p className="small scaffold">{t("target.scaffold")}</p>}
              </details>
            )}
            {/* THE MARKED CHECK IS SPOKEN BEFORE IT IS ANSWERED. For the four
                audio-first subjects, and one line of chrome so the question
                stays high on a phone. */}
            {isAudioSubject(c.subject) ? <SubjectCheckInstructions subject={c.subject} /> : null}
            <div className="qprompt">
              <PromptText text={q.prompt} figure={q.figure} />
              {/* The bank is English, so the voice is: see SpeakButton. For
                  chemistry the OPTIONS are read too: a learner who cannot read
                  the prompt can hear it, but still has to choose between four
                  written answers — so the check would remain unanswerable. */}
              <SpeakButton
                text={isAudioSubject(c.subject) ? [q.prompt, ...(q.choices ?? [])].join(". ") : q.prompt}
                lang="en"
                label={isAudioSubject(c.subject) ? "Hear the question and the answers" : undefined}
              />
            </div>
            {/* WHAT THIS QUESTION IS TESTING, said BEFORE it is answered.

                Every field in this line existed already and reached the learner
                only later: the demand level surfaced after the sitting, in the
                diagnostic report; the marks nowhere at all. The rule that
                composes them is lib/question-bank#declareQuestion, so this page
                and the published static page declare one item the same way.

                THE BELIEFS IT DISCRIMINATES ARE NOT NAMED HERE. Reading "sign
                slip" before answering is a hint, and a question that warns you
                about its own trap measures nothing — they appear with the
                verdict, where they can teach instead of pre-empt. */}
            <QuestionDeclaration q={q} t={t} conceptTitle={ctitle(lang, q.conceptId)} />
            {/* ── WHERE THE WORKING GOES ────────────────────────────────────
                The question asks for an answer; this is the paper it is worked
                out on. It is deliberately placed BEFORE the options and before
                the answer box, because that is the order the work happens in,
                and it survives a wrong answer so a retry is the same sheet
                rather than a blank one. Nothing reads it (the sheet says so
                itself) — see components/work-sheet.tsx for why that is a rule
                rather than a gap. */}
            <WorkSheet
              questionId={q.id}
              label={t("work.label")}
              placeholder={t("work.ph")}
              note={t("work.note")}
              hideLabel={t("common.close")}
            />
            {/* ── HOW THIS QUESTION IS ANSWERED ────────────────────────────
                A numeric item asks the learner to PRODUCE the answer, so it
                gets a box; everything else keeps the four options. The switch
                is on the question's own declared kind, so no surface has to
                guess and a numeric item can never be answered by recognition
                just because that is what the page used to draw. */}
            {q.responseKind === "numeric" ? (
              <NumericAnswer
                questionId={q.id}
                unit={q.tolerance?.unit}
                disabled={!!graded || saved || busy[0]}
                label={t("answer.label")}
                checkLabel={t("learn.check")}
                emptyHint={t("answer.needNumber")}
                onSubmit={(raw) => void submit({ numericAnswer: raw })}
              />
            ) : q.responseKind === "fraction" ? (
              <FractionAnswer
                questionId={q.id}
                disabled={!!graded || saved || busy[0]}
                label={t("answer.label")}
                checkLabel={t("learn.check")}
                emptyHint={t("answer.needNumber")}
                onSubmit={(given) => void submit({ fractionAnswer: given })}
              />
            ) : q.responseKind === "pair" ? (
              <PairAnswer
                questionId={q.id}
                disabled={!!graded || saved || busy[0]}
                label={t("answer.label")}
                checkLabel={t("learn.check")}
                emptyHint={t("answer.needNumber")}
                onSubmit={(given) => void submit({ pairAnswer: given })}
              />
            ) : (
              <div className="choices">
                {q.choices.map((choice, i) => {
                  const cls =
                    graded
                      ? i === graded.answerIndex ? "ok" : i === picked ? "bad" : ""
                      : picked === i ? "sel" : "";
                  return (
                    <button
                      key={i}
                      className={`choice ${cls}`}
                      disabled={!!graded || saved || busy[0]}
                      onClick={() => answer(i)}
                    >
                      <span className="mark" data-idx={String.fromCharCode(65 + i)} />
                      <span className="choice-text"><MathText text={choice} /></span>
                    </button>
                  );
                })}
              </div>
            )}
            {saved && (
              // Honest, and in the learner's language: the answer is safe, the
              // marking has not happened, and the bar above says how many are
              // waiting. No verdict is invented for it.
              <p className="small muted" style={{ marginTop: 12 }}>{t("offline.answerSaved")}</p>
            )}
            {q && !graded && !saved && (
              <div style={{ marginTop: 14 }}>
                {!stuck ? (
                  <button className="btn ghost small" onClick={() => setStuck(true)}>
                    <Icon name="stuck" />
                    {t("hint.stuck")}
                  </button>
                ) : (
                  <div className="card soft" style={{ padding: 14, marginBottom: 0 }}>
                    <p className="small" style={{ margin: "0 0 10px", fontWeight: 600 }}>{t("hint.howMuch")}</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {HINT_LEVELS.map((h) => (
                        <button
                          key={h.level}
                          className={`btn ghost small ${hintLevel >= h.level ? "sel" : ""}`}
                          disabled={hintBusy}
                          title={t(h.descKey)}
                          onClick={() => void askHint(h.level)}
                        >
                          {/* How much help this level is, as a filled meter of
                              four. Drawn rather than typed: the emoji dots this
                              replaces were set by the device's own emoji font,
                              so the row of controls disagreed about size, and
                              the ramp ended in the marking red — which marks a
                              wrong answer, not a learner asking for help. */}
                          <span className="hint-dot" aria-hidden="true">
                            {[1, 2, 3, 4].map((n) => <i key={n} className={n <= h.level ? "on" : ""} />)}
                          </span>
                          {t(h.labelKey)}
                        </button>
                      ))}
                    </div>
                    {hint && (
                      <div className="note" style={{ marginTop: 10 }}>
                        <strong>{t("learn.hint")} · {hintLevel}</strong>
                        <span><MathText text={hint} /></span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
            {graded && (
              // The verdict is the thing a learner waits for and a screen reader
              // has nothing to read: without a live region the marking happens
              // in silence and the page "does nothing". Announced politely, so
              // the explanation is not cut off mid-sentence by the next one.
              <div className={`feedback ${graded.correct ? "ok" : "no"}`} role="status" aria-live="polite">
                <span className="verdict">{graded.correct ? `✓ ${t("learn.correct")}` : `✗ ${t("learn.wrong")}`}</span>
                {/* On a wrong answer the likely mistake comes FIRST and in one
                    line — that is the sentence that teaches. The worked
                    explanation is offered underneath it rather than dumped on
                    top of it, because three paragraphs of algebra arriving the
                    instant an answer is marked is how feedback stops being
                    read at all. */}
                {/* WHAT THEIR OWN OPTION MEANT, before the item-level diagnosis.
                    A wrong answer used to say the same thing to every learner who
                    made any mistake on this concept; the family knows what each
                    distractor stands for ("you subtracted instead of adding"),
                    and that is the sentence that teaches. It is omitted wherever
                    nobody wrote a note — a padded near-miss has no meaning to
                    explain. */}
                {graded.choiceNote && (
                  <p className="small" style={{ margin: "0 0 8px" }}>{graded.choiceNote}</p>
                )}
                {graded.misconceptionId && MISCONCEPTIONS_BY_ID[graded.misconceptionId] && (() => {
                  // A TARGETED REPAIR WHEN ONE EXISTS, and the old one-liner when
                  // it does not. The fallback used to be the ONLY behaviour: the
                  // name of the belief, then the first sentence of its coaching
                  // paragraph — the same sentence for every learner who made any
                  // mistake on this concept. `repairFor` answers null outside the
                  // authored set, so nothing renders as an empty card.
                  const repair = repairFor(conceptId, graded.misconceptionId);
                  if (repair) {
                    return (
                      <div style={{ margin: "0 0 10px" }}>
                        <p style={{ margin: "0 0 8px" }}>
                          <b className="tag">
                            {mcName(lang, graded.misconceptionId!, MISCONCEPTIONS_BY_ID[graded.misconceptionId!]?.name ?? graded.misconceptionId)}
                          </b>
                        </p>
                        <RepairCard plan={repair} />
                      </div>
                    );
                  }
                  return (
                    <p style={{ margin: "0 0 8px" }}>
                      <b className="tag">{mcName(lang, graded.misconceptionId!, MISCONCEPTIONS_BY_ID[graded.misconceptionId!]?.name ?? graded.misconceptionId)}</b>
                      {" — "}{MISCONCEPTIONS_BY_ID[graded.misconceptionId!].coaching.split(".")[0]}.
                    </p>
                  );
                })()}
                {graded.correct || showWhy ? (
                  <>
                    <span className="why-title">{t("learn.explain")}</span>
                    <MathText text={graded.explanation} />
                  </>
                ) : (
                  <button type="button" className="linkish" onClick={() => setShowWhy(true)}>
                    {t("learn.explain")} →
                  </button>
                )}
                {/* WHAT THE ANSWER PROVED, not just that it was right: the
                    verdict in its short name (the same word the evidence
                    tables and the teacher's monitor use) plus the sentence
                    that explains it. The difference between "correct" and
                    "independently correct" is the whole basis of the learner
                    model, and until recently only the model knew it. */}
                {(() => {
                  // The ONE verdict rule (lib/proof.ts#verdictForGrade): this
                  // page decides nothing about what an answer proved — it
                  // renders the word the shared rule gives the facts the SERVER
                  // attributed, exactly as /try and /solve now do.
                  const v = verdictForGrade(graded.evidence, graded.correct);
                  return v ? (
                    <p className="proof-line">
                      <span className="proof-k">{t("ev.eyebrow")}</span>
                      <span className={`chip ${v === "independent" || v === "transfer" || v === "retained" ? "good" : ""}`}>{t(proofLabelKey(v))}</span>
                      <span className="small">{t(proofSentenceKey(v))}</span>
                    </p>
                  ) : null;
                })()}
                {/* WHAT THE ITEM WAS CHECKING FOR is not listed here, and that is
                    a design fact rather than an omission: a served question
                    withholds its tags with the rest of the answer key
                    (QuestionView), so the beliefs an item discriminates reach
                    the learner as the DIAGNOSIS above — named for the mistake
                    actually made, which teaches, rather than as a list of traps
                    to watch for, which is a hint. The full tag list is in the
                    declaration for the surfaces that hold the key. */}
              </div>
            )}
            {graded?.flare && <MicroDiagnostic flare={graded.flare} lang={lang} />}
            {/* The session's one primary action, and it always has a next step:
                another question, the prove-it, or the result screen. */}
            {graded && (
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                {stage_ === "transfer" ? (
                  <button className="btn" onClick={() => void finish()} disabled={busy[0]}>
                    {t("sess.finish")} →
                  </button>
                ) : count >= target ? (
                  <>
                    <button className="btn" onClick={() => void loadTransfer()} disabled={busy[0]}>
                      {t(transferable === false ? "sess.deepProve" : "sess.prove")} →
                    </button>
                    <button className="btn ghost" onClick={() => void finish()} disabled={busy[0]}>
                      {t("sess.finish")}
                    </button>
                  </>
                ) : (
                  // On a wrong answer the SAME action is offered under its
                  // honest name: a fresh question on this idea. "Next" after a
                  // mistake reads as "move on", which is the opposite of what
                  // the engine does next.
                  <button className="btn" onClick={load} disabled={busy[0]}>
                    {graded.correct ? t("learn.next") : t("common.retry")} →
                  </button>
                )}
              </div>
            )}
          </>
        )}
        {!result && !q && !err && <p className="muted small">{t("common.loading")}</p>}
      </div>
        </div>

        {/* The tutor, beside the question and never instead of it. */}
        <TutorPanel
          conceptId={conceptId}
          questionText={q?.prompt}                  questionNumber={fill(t("sess.qOf"), { n: qOrdinal, m: target })}
          open={tutorOpen}
          onToggle={() => setTutorOpen((v) => !v)}
        />
      </div>
        </>
      )}

      {/* THE LEARNER-NOTES BOARD IS GONE, AND ITS API IS NOT.
          This stage ended with "✎ LEARNER NOTES — short notes from other learners
          on this idea. Write one, mark one helpful, or copy one and make it your
          own": an empty board at the foot of every lesson, under a heading
          written for a feature nobody had used yet, after the lesson had already
          ended. Removed from the screen on request; `/api/packs` and its client
          calls are untouched, so a class that has written notes loses nothing and
          a future surface can render them — what was wrong was putting an empty
          social board where a learner expects the next thing to do. */}
      <div className="actions" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
        <Link href={`/learn/${subject}`} className="btn ghost small">← {t(SUBJECT_LABELS[subject])}</Link>
        {/* ONE DOOR TO THE TUTOR. This linked to the old standalone tutor PAGE
            while the panel sat beside the question on this very screen — two
            affordances for one thing, and the button navigated a learner AWAY
            from the question to ask about it. The panel is the tutor now (§tutor)
            and the page it pointed at is reachable only by URL; this is the
            duplicate the reviewer saw at the bottom of the page. */}
      </div>
    </div>
  );
}

/** WHAT THIS QUESTION IS FOR — the objective, in the learner's language.
 *
 *  This line read "What is this testing? Multi-step · Marks: 1": two pieces of
 *  exam-board machinery in a practice session, where a learner needs to know
 *  what they are being asked to get better at, not which mark-scheme box the
 *  item ticks. It names the concept now — the objective is the skill — and the
 *  demand and marks stay as METADATA on the element rather than as ink on the
 *  screen. In an exam sitting the marks belong on the paper (lib/papers), which
 *  is where they are drawn; a practice item is one answer and one mark.
 *
 *  The record itself is still lib/question-bank#declareQuestion's, so this page
 *  and the published static one declare one item the same way, and the beliefs
 *  the item discriminates remain unread here: naming them before the answer is
 *  a hint, and they are rendered with the verdict instead.
 */
function QuestionDeclaration({ q, t, conceptTitle }: { q: Parameters<typeof declareQuestion>[0]; t: (key: string) => string; conceptTitle: string }) {
  const declared = declareQuestion(q);
  return (
    <p
      className="small muted"
      data-declaration="1"
      style={{ margin: "6px 0 0" }}
      title={`${t(`skill.${declared.skill}`)} · ${t("own.marks")}: ${declared.marks}`}
    >
      <span className="why-label">{t("ask.whatTesting")}</span>{" "}
      {conceptTitle}
    </p>
  );
}
