"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ctitle, mcName } from "@/lib/content-i18n";
import { boardName } from "@/lib/curriculum";
import { loadLocalProfileId, loadLocalProfileSecret, useI18n } from "@/lib/client";
import * as api from "@/lib/api/client";
import { fill } from "@/lib/i18n-core";
import { MISCONCEPTIONS_BY_ID } from "@/lib/misconceptions";
import PaperAnalysisPanel, { type PaperAnalysisShape } from "@/components/paper-analysis";
import PromptText from "@/components/prompt-text";
import GraphPlot from "@/components/graph-plot";
import TableAnswer, { type TableView } from "@/components/table-answer";
import MathText from "@/components/math-text";
import { subjectLabel } from "@/lib/subjects";
import { OfficialExamSources } from "@/components/official-exam-sources";
import type { BoardId, FigureSpec, NumericTolerance, ProfileState, ResponseKind, SubjectId } from "@/lib/types";
import { emptySittingState } from "@/lib/papers";

// ─────────────────────────────────────────────────────────────────────────────
// Exam papers. Pick the paper your board actually sets, sit it under its own
// time limit and mark rules, then read the mark scheme and your grade estimate.
//
// During a paper there are no statistics, no recommendations and no side
// panels — and, since this is an exam, not a worksheet, the paper is not one
// long scroll either. You see ONE question, you always know which question of
// how many you are on, what it is worth, and you can flag one to come back to
// and jump anywhere in the paper through the grid. Finish is always in reach.
// ─────────────────────────────────────────────────────────────────────────────

interface PaperQuestionView {
  id: string;
  conceptId: string;
  seed: string;
  marks: number;
  difficulty: number;
  view: {
    prompt: string; choices: string[]; figure?: FigureSpec;
    /** Absent means a choice item. A numeric item is answered in a box, and its
     *  choices are never rendered as the answer. */
    responseKind?: ResponseKind;
    tolerance?: NumericTolerance;
  };
}

interface PaperSection {
  name: string;
  marksEach: number;
  questions: PaperQuestionView[];
}

interface Paper {
  id: string;
  name: string;
  qualification: string;
  level: string;
  subject: SubjectId;
  board: BoardId;
  minutes: number;
  marks: number;
  calculator: boolean;
  boundaries: Array<{ grade: string; pct: number }>;
  /** Carried on the sitting itself, so the result screen can still say what the
   *  paper was after the library changes. */
  basis?: "published" | "modelled";
  shapeSource?: string | null;
  shapeNote?: string | null;
  sections: PaperSection[];
  questionCount: number;
}

interface PaperListEntry {
  id: string;
  name: string;
  subject: SubjectId;
  minutes: number;
  marks: number;
  calculator: boolean;
  /** The awarding body's own code, when this is one board's paper. Two boards
   *  publish identically named GCSE papers, so the picker must name it. */
  board?: string | null;
  authored: boolean;
  /** "published" — the awarding body publishes this shape; "modelled" —
   *  OpenMind built it to the course's band. Said on every row: these two look
   *  identical otherwise, and only one of them is the learner's exam. */
  basis?: "published" | "modelled";
  /** The URL the published shape was read from, where one is on file. */
  shapeSource?: string | null;
  /** A caveat about the shape, where it needs one. */
  shapeNote?: string | null;
  /** Built from this learner's own record (see lib/papers#needsReading). */
  needs?: boolean;
}

interface MarkResult {
  raw: number;
  total: number;
  pct: number;
  grade: string | null;
  perQuestion: Array<{
    id: string; conceptId: string; marks: number; awarded: number;
    correct: boolean | null; chosen: number | null; given?: string | null; invalid?: boolean;
    answer: number; explanation: string;
    /** The misconceptions this question probes, from the answer key. */
    tags: string[];
  }>;
}

interface AiStatusShape { enabled: boolean; provider: string | null; model: string | null }

export default function PapersPage() {
  const { t, lang } = useI18n();
  const [profile, setProfile] = useState<ProfileState | null>(null);
  const [list, setList] = useState<PaperListEntry[]>([]);
  const [ai, setAi] = useState<AiStatusShape>({ enabled: false, provider: null, model: null });
  const [qualification, setQualification] = useState("");
  const [level, setLevel] = useState("");
  const [paper, setPaper] = useState<Paper | null>(null);
  const [source, setSource] = useState<{ source: string; aiQuestions: number; engineQuestions: number } | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  // Numeric-response questions are one typed value each, not a choice index.
  const [numericAnswers, setNumericAnswers] = useState<Record<string, string>>({});
  // Typed answers for a constructed-response question: one string per part.
  // Kept apart from `answers` because a part's answer is TEXT, not a choice
  // index, and the route marks the two through different schemes.
  const [typed, setTyped] = useState<Record<string, string[]>>({});
  // The working, per part. A method mark is earned ONLY from this box: it is
  // never inferred from a right answer, because a method nobody can see is not
  // evidence of a method.
  const [working, setWorking] = useState<Record<string, string[]>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [current, setCurrent] = useState(0);
  const [result, setResult] = useState<MarkResult | null>(null);
  const [conceptsTested, setConceptsTested] = useState<Array<{ id: string; title: string; subject: string }>>([]);
  const [analysis, setAnalysis] = useState<PaperAnalysisShape | null>(null);
  const [busy, setBusy] = useState(false);
  const [withAi, setWithAi] = useState(false);
  const [left, setLeft] = useState(0);
  const [err, setErr] = useState("");
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  /** THE ONLY WAY A SITTING IS CLEARED. Both a new paper and the return-to-
   *  picker control call this, so a field added later cannot be cleared on one
   *  boundary and forgotten on the other — the class of bug that let q33's
   *  structured answer replay into a later paper. */
  const clearSitting = useCallback(() => {
    const empty = emptySittingState();
    setAnswers(empty.answers);
    setNumericAnswers(empty.numeric);
    setTyped(empty.typed);
    setWorking(empty.working);
    setFlagged(empty.flagged);
    setCurrent(empty.current);
  }, []);

  /** Who the paper is FOR. Papers are recorded as independent evidence, so the
   *  sitting has to be attributable to a real learner — but only the IDENTIFIER
   *  is named here: the capability is not the page's to build, and the operation
   *  attaches it (lib/api/transport.ts).
   *
   *  The language belongs in every paper request, including the list: a
   *  specification-built paper is NAMED in the learner's language, and the list
   *  is where that name is first read. */
  const authQuery = useCallback((): { id?: string; lang: string } => {
    const id = loadLocalProfileId();
    return { ...(id ? { id } : {}), lang };
  }, [lang]);

  useEffect(() => {
    api.paperList(authQuery())
      .then((d) => {
        setList(d.papers ?? []);
        setQualification(d.qualification ?? "");
        setLevel(d.level ?? "");
        if (d.ai) setAi(d.ai as AiStatusShape);
      })
      .catch(() => setErr(t("common.error")));

    const id = loadLocalProfileId();
    if (id) {
      // A device that predates capability secrets has an id but no token; this
      // read BINDS one to it. That is the only place a read still mints by
      // hand, and it is why it happens before the operation rather than inside
      // it — see the policy note on lib/api/transport.ts#LEARNER_DOORS.
      loadLocalProfileSecret();
      api.readProfile(id)
        .then((s) => setProfile(s as ProfileState))
        .catch(() => undefined);
    }
  }, [authQuery, t]);

  const stopTimer = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);

  useEffect(() => stopTimer, [stopTimer]);

  async function startPaper(templateId: string, subject: SubjectId) {
    setBusy(true);
    setErr("");
    setResult(null);
    try {
      const data = await api.paperFor({
        ...authQuery(),
        templateId,
        subject,
        seed: `${Date.now().toString(36)}`,
        ...(withAi && ai.enabled ? { ai: 1 } : {}),
      });
      setPaper(data.paper);
      setSource({ source: data.source, aiQuestions: data.aiQuestions, engineQuestions: data.engineQuestions });
      // EVERY SITTING STARTS EMPTY, including the typed and working maps. The
      // question ids are positional (`q33` in every paper), so leaving them
      // behind let a learner's previous structured answer appear — and be
      // submitted — in a paper they had not answered. Cleared on start, not only
      // when the picker is revisited.
      clearSitting();
      setLeft(data.paper.minutes * 60);
      stopTimer();
      timer.current = setInterval(() => {
        setLeft((s) => {
          if (s <= 1) {
            stopTimer();
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } catch {
      setErr(t("common.error"));
    } finally {
      setBusy(false);
    }
  }

  async function submit() {
    if (!paper) return;
    stopTimer();
    setBusy(true);
    setErr("");
    try {
      // With an id, the marking is RECORDED as evidence; without one, the paper
      // is still marked and nothing is stored. The learner id is named here
      // because only the page knows whether there is a learner; the capability
      // travels with the operation.
      const id = loadLocalProfileId();
      const data = await api.markPaper({
        paperId: paper.id, answers, numericAnswers, structuredAnswers: typed, structuredWorking: working,
        lang, ...(id ? { id } : {}),
      });
      setResult(data.result);
      setAnalysis((data.analysis as PaperAnalysisShape | null) ?? null);
      setConceptsTested(data.conceptsTested ?? []);
    } catch {
      setErr(t("common.error"));
    } finally {
      setBusy(false);
    }
  }

  /** The picker is GROUPED BY SUBJECT. It used to hold a handful of board
   *  papers; every qualification now offers three paper shapes in four sittings
   *  per subject, so a flat list mixed four subjects and twenty rows and the
   *  learner had to read every name to find their own. Grouping keeps the page
   *  scannable and keeps the server's order inside each subject — a board paper
   *  stays above the built papers, because the board's is the one the learner
   *  actually sits. */
  const grouped = useMemo(() => {
    const by = new Map<SubjectId, PaperListEntry[]>();
    for (const p of list) {
      const rows = by.get(p.subject);
      if (rows) rows.push(p);
      else by.set(p.subject, [p]);
    }
    return [...by.entries()];
  }, [list]);

  /** The whole paper in sitting order. The sitting shows ONE question, but the
   *  counter, the grid and the flags all work over the flat list. */
  const flat = useMemo(
    () => (paper ? paper.sections.flatMap((s) => s.questions.map((q) => ({ ...q, section: s.name }))) : []),
    [paper],
  );

  const answeredCount = flat.filter((q) => typeof answers[q.id] === "number"
    || (numericAnswers[q.id] ?? "").trim() !== ""
    || (typed[q.id] ?? []).some((v) => v.trim() !== "")
    || (working[q.id] ?? []).some((v) => v.trim() !== "")).length;
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  /** A grade band is a symbol (A*, 7, 500) or a word. Only "Pass" is a word. */
  const gradeLabel = (g: string | null) => (g === "Pass" ? t("pp.gradePass") : g ?? "—");
  /** The awarding body's own name plus the qualification and tier — the header
   *  a learner would read at the top of the real paper. */
  const examHead = (p: Paper) =>
    [boardName(p.board), p.qualification, p.level].filter(Boolean).join(" · ");

  const toggleFlag = (id: string) => setFlagged((f) => ({ ...f, [id]: !f[id] }));

  return (
    <main className="container narrow" style={{ paddingTop: 32, maxWidth: 800 }}>
      {/* The page's own chrome belongs to the picker, not to the exam: once a
          paper is under way there is nothing on screen but the paper. */}
      {!paper && (
        <>
          <p className="eyebrow"><span className="no">◉</span> {t("pp.title")}</p>
          <h1>{qualification ? `${qualification}${level ? ` · ${level}` : ""}` : t("pp.title")}</h1>
          <p className="lead">{t("pp.lead")}</p>

          <p className="small muted" style={{ borderLeft: "2px solid var(--rule, #ddd)", paddingLeft: 10 }}>
            {t("pp.honest")}
          </p>

          <p className="small muted">
            {ai.enabled
              ? `${t("ai.on")} · ${ai.provider}${ai.model ? ` (${ai.model})` : ""}`
              : t("ai.off"        )}
            {/* The deployment note ("add an API key on the server") used to
                print under this line. It is an OPERATOR's sentence on a
                learner's exam page — the learner's question is what the marking
                means, not how the deployment is configured. That line lives in
                docs/DEPLOYMENT.md, where the person who can act on it reads. */}
          </p>
        </>
      )}

      {err && <p className="marking bad" style={{ padding: "10px 14px" }}><span className="mark" aria-hidden="true">✗</span> {err}</p>}

      {/* ── Paper picker ─────────────────────────────────────────────────── */}
      {!paper && !result && (
        <>
          <div className="exercise" style={{ marginTop: 20 }}>
            <h2 style={{ marginTop: 0 }}>{t("pp.pick")}</h2>
            <p className="small muted">{t("pp.pickLead")}</p>
            {list.length === 0 && <p className="muted">{t("pp.empty")}</p>}
            {grouped.map(([subject, rows]) => (
              <section key={subject} style={{ marginTop: 14 }}>
                <h3 className="small" style={{ margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  {subjectLabel(subject, lang)}
                </h3>
                <div style={{ display: "grid", gap: 10 }}>
                  {rows.map((p) => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 12 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                        {/* No subject here: the heading above names it. The
                            BOARD is, because it is the only thing that tells
                            two identically named GCSE papers apart. */}
                        <div className="small muted">
                          {p.board ? `${boardName(p.board)} · ` : ""}
                          {p.marks} {t("pp.marks")} · {p.minutes} {t("pp.min")} · {p.calculator ? t("pp.calc") : t("pp.noCalc")}
                        </div>
                        {/* WHAT THIS PAPER IS. Seven qualifications had a shape
                            read from their awarding body and every other one had
                            a shape OpenMind built — and both were shown under a
                            single sentence claiming the learner's board
                            "specification and format". Which of the two this row
                            is, is the difference between a mock of their exam
                            and a practice set, so it is said here, per row. */}
                        <div className="small muted">
                          {p.basis === "published" ? t("pp.mirrors") : t("pp.practiceSet")}
                          {p.shapeSource && (
                            <>{" · "}<a href={p.shapeSource} target="_blank" rel="noreferrer">{t("pp.shapeSource")}</a></>
                          )}
                        </div>
                        {/* The caveat only exists on shapes that need one: a body
                            that publishes its papers and hours but not its item
                            counts. Data, not translation — it names another
                            country's document, so it is shown as written. */}
                        {p.shapeNote && <div className="small muted">{p.shapeNote}</div>}
                        {/* WHAT MAKES THIS PAPER DIFFERENT, SAID OUT LOUD. Its
                            name names it; only the record explains it, and a
                            paper that claims to be for this learner without
                            saying why is a claim rather than a reason. */}
                        {p.needs && <div className="small muted">{t("pp.needsWhy")}</div>}
                      </div>
                      <button
                        className="btn small"
                        disabled={busy}
                        aria-label={`${t("pp.start")}: ${p.name}`}
                        onClick={() => startPaper(p.id, p.subject)}
                      >
                        {t("pp.start")}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            ))}
            {ai.enabled && (
              <label className="checks" style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 14 }}>
                <input type="checkbox" checked={withAi} onChange={(e) => setWithAi(e.target.checked)} />
                {t("pp.aiToggle")}
              </label>
            )}
          </div>

          <div style={{ marginTop: 20 }}>
            <OfficialExamSources />
          </div>

          <p className="small muted" style={{ marginTop: 20 }}>
            <Link href="/learn">{t("nav.learn")}</Link> · <Link href="/dashboard">{t("nav.home")}</Link>
          </p>
        </>
      )}

      {/* ── The sitting — one question, as in an exam ─────────────────────── */}
      {paper && !result && flat.length > 0 && (() => {
        const idx = Math.min(current, flat.length - 1);
        const q = flat[idx];
        const num = idx + 1;
        const total = flat.length;
        const chosen = answers[q.id];
        // A constructed-response question has parts and no options. The branch
        // below is explicit: it never falls back to four choices and call them
        // the answer.
        // The client's wire type predates structured items, so the shape is
        // named here rather than widening a shared type the whole paper list
        // reads. Optional: every existing question has no parts.
        const structured = (q as typeof q & {
          structured?: {
            itemId: string; title: string; note: string;
            parts: Array<{
              id: string; prompt: string; marks: number; unit?: string;
              methodPrompt?: string; methodMarks?: number;
              response?: "number" | "graph" | "plot" | "readoff" | "algebra" | "table" | "short";
              graph?: { xMin: number; xMax: number; yMin: number; yMax: number };
              plot?: { xMin: number; xMax: number; yMin: number; yMax: number };
              table?: TableView;
            }>;
          };
        }).structured;
        const isFlagged = !!flagged[q.id];
        return (
          <>
            {/* Exam header: the board, qualification and tier, then the paper
                name, then where you are in it and the clock. Sticky, because
                during a paper the clock must never leave the screen. */}
            <header
              data-exam-head
              style={{
                // `top: var(--topbar-h)`, like the practice surface's question
                // bar: the topbar is sticky at 0 with a HIGHER z-index, so a
                // header pinned to 0 slides UNDERNEATH it and its first line —
                // the board and qualification — is hidden the moment the
                // learner scrolls. Pinned below the bar, the two never overlap.
                position: "sticky", top: "var(--topbar-h)", zIndex: 3,
                background: "var(--surface, #fff)",
                borderBottom: "1px solid var(--rule, #e5e7eb)",
                padding: "12px 0 10px", marginBottom: 4,
              }}
            >
              <p className="eyebrow" style={{ margin: 0 }}>{examHead(paper)}</p>
              <div className="rowline" style={{ marginTop: 2 }}>
                <strong className="grow">{paper.name}</strong>
                <span className="small muted" style={{ fontVariantNumeric: "tabular-nums" }} data-question-of>
                  {fill(t("pp.questionOf"), { n: num, m: total })}
                </span>
                <span className="small" style={{ fontVariantNumeric: "tabular-nums" }}>⏱ {clock}</span>
              </div>
            </header>

            {source && (
              <p className="small muted" style={{ marginTop: 8 }}>
                {source.source === "ai" ? t("ai.written") : source.source === "mixed" ? `${t("ai.written")} (${source.aiQuestions}/${source.aiQuestions + source.engineQuestions})` : t("ai.engine")}
              </p>
            )}

            {/* The grid: every question in the paper, one press away — with the
                flagged ones marked, exactly as a candidate circles them. */}
            <nav aria-label={t("pp.grid")} data-question-grid style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
              {flat.map((qq, i) => {
                const done = typeof answers[qq.id] === "number"
                  || (numericAnswers[qq.id] ?? "").trim() !== ""
                  || (typed[qq.id] ?? []).some((v) => v.trim() !== "")
                  || (working[qq.id] ?? []).some((v) => v.trim() !== "");
                const fl = !!flagged[qq.id];
                const on = i === current;
                return (
                  <button
                    key={qq.id}
                    type="button"
                    aria-current={on ? "true" : undefined}
                    aria-label={`${t("pp.q")} ${i + 1}${fl ? ` · ${t("pp.flagged")}` : ""}`}
                    data-answered={done ? "1" : "0"}
                    data-flagged={fl ? "1" : "0"}
                    onClick={() => setCurrent(i)}
                    className={on ? "btn small" : "btn ghost small"}
                    style={{
                      minWidth: 34, padding: "4px 6px", fontVariantNumeric: "tabular-nums",
                      borderBottom: fl ? "3px solid var(--mark-caution)" : undefined,
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </nav>

            <section style={{ marginTop: 20 }}>
              <div className="rowline">
                <span className="small muted grow">
                  {t("pp.q")} {num} · {q.marks} {t("pp.marks")} · {ctitle(lang, q.conceptId)}
                </span>
                <button
                  type="button"
                  className="btn ghost small"
                  aria-pressed={isFlagged}
                  data-flag-control
                  onClick={() => toggleFlag(q.id)}
                >
                  {isFlagged ? `⚑ ${t("pp.flagged")}` : `⚐ ${t("pp.flag")}`}
                </button>
              </div>
              {/* THE QUESTION, DRAWN AS WHAT IT IS — through the SAME component
                  every other surface uses (components/prompt-text.tsx). It was
                  a bare `<p>{q.view.prompt}</p>` here and only here, so a
                  computing question authored as a program arrived as ONE LINE:
                  `x = 8 y = 6 x = x + y print(x)` — the newlines collapsed and
                  the indentation, which IS the example, was gone. On a paper,
                  which is the surface a learner reads most carefully. */}
              <div className="qtext" style={{ marginTop: 10 }}>
                <PromptText text={q.view.prompt} figure={q.view.figure} />
              </div>
              {structured && (
                <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
                  <p className="small muted" style={{ margin: 0 }}>{structured.note}</p>
                  {structured.parts.map((part, pi) => {
                    const vals = typed[q.id] ?? structured.parts.map(() => "");
                    const works = working[q.id] ?? structured.parts.map(() => "");
                    return (
                      <label
                        key={part.id}
                        style={{ display: "grid", gap: 6, padding: "10px 12px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 10 }}
                      >
                        <span className="small">
                          <b>({part.id})</b> <MathText text={part.prompt} />
                        </span>
                        <span className="small muted">
                          {part.marks} {t("pp.marks")}{part.unit ? ` · ${part.unit}` : ""}
                        </span>
                        {/* A GRAPH PART IS ANSWERED BY STATING THE LINE. Two points
                            are what a line is, and the marker reads the line they
                            define — so the instruction says that rather than
                            pretending the learner can drag one here. */}
                        {part.response === "graph" && (
                          <span className="small muted">
                            Two points as x,y and x,y — any two points on the correct
                            line are accepted. Grid: x from {part.graph?.xMin} to {part.graph?.xMax}, y from {part.graph?.yMin} to {part.graph?.yMax}.
                          </span>
                        )}
                        {part.response === "plot" && part.plot ? (
                          <GraphPlot
                            bounds={part.plot}
                            value={vals[pi] ?? ""}
                            onChange={(next) => setTyped((m) => {
                              const list = [...(m[q.id] ?? structured.parts.map(() => ""))];
                              list[pi] = next;
                              return { ...m, [q.id]: list };
                            })}
                            label={`${t("pp.q")} ${num} (${part.id})`}
                          />
                        ) : part.response === "table" && part.table ? (
                          <TableAnswer
                            table={part.table}
                            value={vals[pi] ?? ""}
                            onChange={(next) => setTyped((m) => {
                              const list = [...(m[q.id] ?? structured.parts.map(() => ""))];
                              list[pi] = next;
                              return { ...m, [q.id]: list };
                            })}
                            label={`${t("pp.q")} ${num} (${part.id})`}
                          />
                        ) : (
                          <input
                            type="text"
                            autoComplete="off"
                            placeholder={part.response === "graph" ? "0,1  2,5"
                              : part.response === "readoff" ? "value of y"
                                : part.response === "algebra" ? "e.g. 3x + 12"
                                  : undefined}
                            value={vals[pi] ?? ""}
                            onChange={(e) => setTyped((m) => {
                              const next = [...(m[q.id] ?? structured.parts.map(() => ""))];
                              next[pi] = e.target.value;
                              return { ...m, [q.id]: next };
                            })}
                            aria-label={`${t("pp.q")} ${num} (${part.id})`}
                            style={{ padding: "10px 12px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 8 }}
                          />
                        )}
                        {part.methodPrompt && (
                          <>
                            <span className="small muted">
                              {part.methodPrompt} · {part.methodMarks ?? 1} {t("pp.marks")}
                            </span>
                            <input
                              type="text"
                              autoComplete="off"
                              value={works[pi] ?? ""}
                              onChange={(e) => setWorking((m) => {
                                const next = [...(m[q.id] ?? structured.parts.map(() => ""))];
                                next[pi] = e.target.value;
                                return { ...m, [q.id]: next };
                              })}
                              aria-label={`${t("pp.q")} ${num} (${part.id}) working`}
                              style={{ padding: "10px 12px", border: "1px dashed var(--rule, #e5e7eb)", borderRadius: 8 }}
                            />
                          </>
                        )}
                      </label>
                    );
                  })}
                </div>
              )}
              {/* A NUMERIC ITEM IS ANSWERED, NOT RECOGNISED. The bank's numeric
                  questions have choice-form twins for the MCQ-only surfaces; a
                  paper must not serve that twin back to a learner who is being
                  examined on producing the value. */}
              {!structured && q.view.responseKind === "numeric" && (
                <label className="small" style={{ display: "grid", gap: 6, marginTop: 10 }}>
                  <span>
                    {t("pp.answer")}{q.view.tolerance?.unit ? ` · ${q.view.tolerance.unit}` : ""}
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    value={numericAnswers[q.id] ?? ""}
                    onChange={(e) => setNumericAnswers((m) => ({ ...m, [q.id]: e.target.value }))}
                    aria-label={`${t("pp.q")} ${num} ${t("pp.answer")}`}
                    placeholder={q.view.tolerance?.display ? `e.g. ${q.view.tolerance.display}` : undefined}
                    style={{ padding: "10px 12px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 8, maxWidth: 280 }}
                  />
                </label>
              )}
              <div style={{ display: "grid", gap: 8 }}>
                {!structured && q.view.responseKind !== "numeric" && q.view.choices.map((c, ci) => (
                  <label
                    key={ci}
                    className={chosen === ci ? "on" : ""}
                    style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 12px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 10, cursor: "pointer" }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={chosen === ci}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: ci }))}
                    />
                    <span><MathText text={c} /></span>
                  </label>
                ))}
              </div>
            </section>

            <div style={{ display: "flex", gap: 10, marginTop: 24, alignItems: "center", flexWrap: "wrap" }}>
              <button
                className="btn ghost"
                onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                disabled={current <= 0}
              >
                {t("pp.prev")}
              </button>
              <button
                className="btn ghost"
                onClick={() => setCurrent((c) => Math.min(flat.length - 1, c + 1))}
                disabled={current >= flat.length - 1}
              >
                {t("pp.next")}
              </button>
              <button className="btn" onClick={submit} disabled={busy}>
                {busy ? t("onb.settingUp") : t("pp.submit")}
              </button>
              <span className="small muted" style={{ marginLeft: "auto" }}>
                {answeredCount}/{flat.length}
                {answeredCount < flat.length ? ` · ${t("pp.allAnswered")}` : ""}
              </span>
            </div>
          </>
        );
      })()}

      {/* ── Exam evidence ────────────────────────────────────────────────── */}
      {paper && result && (() => {
        const correct = result.perQuestion.filter((q) => q.correct === true).length;
        const wrong = result.perQuestion.filter((q) => q.correct === false).length;
        const blank = result.perQuestion.filter((q) => q.correct === null).length;
        return (
          <>
            <div className="exercise" style={{ marginTop: 20 }}>
              <p className="eyebrow" style={{ margin: 0 }}>{examHead(paper)}</p>
              <h2 style={{ marginTop: 4 }}>{t("pp.result")}</h2>
              <p style={{ fontSize: 28, margin: "6px 0" }}>
                {result.raw}/{result.total} · {Math.round(result.pct * 100)}%
              </p>
              <p>
                {t("pp.grade")}: <strong>{gradeLabel(result.grade)}</strong>{" "}
                <span className="small muted">({t("pp.estimate")})</span>
              </p>
              {/* What the paper itself says, before any score: how many you
                  answered correctly, how many you got wrong, how many you left. */}
              <div className="rowline" style={{ marginTop: 8, gap: 16, flexWrap: "wrap" }}>
                <span className="small">
                  <span className="mark good">✓</span> {correct} {t("pp.correct")}
                </span>
                <span className="small">
                  <span className="mark bad">✗</span> {wrong} {t("pp.incorrect")}
                </span>
                <span className="small muted">
                  <span className="mark">○</span> {blank} {t("pp.blank")}
                </span>
              </div>
              <p className="small muted" style={{ marginTop: 8 }}>{t("pp.recorded")}</p>

              {/* NO BOUNDARIES, NO BLOCK. A heading over an empty div is a
                  promise with nothing behind it, and some awarding bodies grade
                  nothing: Guatemala's Graduandos reports achievement in two
                  areas and publishes no cut scores, so its mock has none and
                  says so by omission rather than by inventing a table. */}
              {paper.boundaries.length > 0 && (
                <>
                  <h3>{t("pp.boundary")}</h3>
                  <div className="small muted">
                    {paper.boundaries.map((b) => `${gradeLabel(b.grade)}: ${Math.round(b.pct * 100)}%`).join(" · ")}
                  </div>
                </>
              )}
            </div>

            {/* What the paper actually measured, and what to do next. */}
            {analysis && <PaperAnalysisPanel analysis={analysis} />}

            <h3 style={{ marginTop: 24 }}>{t("pp.mark")}</h3>
            {result.perQuestion.map((q, i) => {
              const mark = q.correct === true ? "✓" : q.correct === null ? "○" : "✗";
              const markClass = q.correct === true ? "good" : q.correct === null ? "" : "bad";
              const label = q.correct === true ? t("pp.correct")
                : q.correct === null ? (q.invalid ? t("pp.notANumber") : t("pp.blank"))
                  : t("pp.incorrect");
              // The idea to check is only claimed for a WRONG answer: a question
              // nobody answered says nothing about what the learner believes.
              const tag = q.correct === false ? (q.tags ?? []).find((x) => MISCONCEPTIONS_BY_ID[x]) : undefined;
              return (
                <div key={q.id} style={{ marginTop: 14, padding: "12px 14px", border: "1px solid var(--rule, #e5e7eb)", borderRadius: 12 }}>
                  <p className="small muted" style={{ margin: 0 }}>
                    {t("pp.q")} {i + 1} · {q.awarded}/{q.marks} · {ctitle(lang, q.conceptId)}
                  </p>
                  <p className="small" style={{ margin: "6px 0" }}>
                    <span className={`mark ${markClass}`} style={{ fontFamily: "var(--mono)", fontWeight: 700 }}>{mark}</span> {label}
                  </p>
                  {tag && (
                    <p className="small" style={{ margin: "4px 0 0" }}>
                      <b className="tag">{`△ ${t("pp.checkIdea")}: ${mcName(lang, tag, MISCONCEPTIONS_BY_ID[tag].name)}`}</b>
                    </p>
                  )}
                  {/* WHICH PARTS PAID. A partial mark of 4/6 without the split
                      tells a learner they lost two marks and not where, which is
                      the one thing a marked paper is for. */}
                  {((q as unknown as { parts?: Array<{ partId: string; awarded: number; marks: number; criteria?: Array<{ id: string; kind: string; label: string; awarded: number; marks: number; met: boolean; why: string }> }> }).parts ?? []).map((p) => (
                    <div key={p.partId} className="small" style={{ marginTop: 4 }}>
                      <b>({p.partId})</b>{" "}
                      {(p.criteria ?? []).map((c) => (
                        <span key={c.id} style={{ marginRight: 10 }} title={c.why}>
                          {c.kind === "method" ? "M" : "A"}{c.awarded}/{c.marks} · {c.met ? "✓" : "✗"} {c.label}
                        </span>
                      ))}
                    </div>
                  ))}
                  <p className="small" style={{ margin: "6px 0 0" }}><MathText text={q.explanation} /></p>
                </div>
              );
            })}

            {conceptsTested.length > 0 && (
              <>
                <h3 style={{ marginTop: 24 }}>{t("pp.tested")}</h3>
                <p className="small muted">{conceptsTested.map((c) => ctitle(lang, c.id)).join(" · ")}</p>
              </>
            )}

            <button className="btn" style={{ marginTop: 20 }} onClick={() => { setPaper(null); setResult(null); setSource(null); setAnalysis(null); clearSitting(); }}>
              {t("pp.another")}
            </button>
          </>
        );
      })()}
    </main>
  );
}
