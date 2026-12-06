"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE WEDGE. "Got a question you can't solve?" — no account, no course, no
// onboarding. Value inside two minutes: paste the question, get the idea
// behind it, prove you understand it, share it. The anonymous profile is
// created lazily *here*, so the quiet learner-model still starts recording
// from the very first interaction.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n, loadLocalProfileId, useLearnLangs } from "@/lib/client";
import { ApiError, matchText, pathFor, progressFor, tutorTurn } from "@/lib/api/client";
import { ctitle, cblurb } from "@/lib/content-i18n";
import { getConcept } from "@/lib/genome";
import { anonServe, anonServeTransfer, anonAnswer } from "@/lib/anon-practice";
import type { AnonPracticeQ } from "@/lib/anon-practice";
import MicroDiagnostic from "@/components/micro-diagnostic";
import PromptText from "@/components/prompt-text";
import MathText from "@/components/math-text";
import SpeakButton from "@/components/speak-button";
import VoiceInput from "@/components/voice-input";
import StarterMode from "@/components/starter-mode";
import NumericAnswer from "@/components/numeric-answer";
import FractionAnswer from "@/components/fraction-answer";
import PairAnswer from "@/components/pair-answer";
import MarkedPanel from "@/components/marked-panel";
import WorkSheet from "@/components/work-sheet";
import { verdictForGrade } from "@/lib/proof";
import type { FlarePayload } from "@/lib/microdiag";

type Stage = "ask" | "matched" | "proving" | "transfer" | "mastered";

export default function SolvePage() {
  const { t, lang } = useI18n();
  const { langs } = useLearnLangs();
  const teachLang = langs.teaching ?? lang;
  const [text, setText] = useState("");
  const [stage, setStage] = useState<Stage>("ask");
  const [conceptId, setConceptId] = useState<string | null>(null);
  const [altIds, setAltIds] = useState<string[]>([]);
  const [unsure, setUnsure] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [q, setQ] = useState<AnonPracticeQ | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  // The teaching that arrives WITH the verdict — the worked reasoning and the
  // named belief a wrong answer sat on. The wedge used to keep only the verdict
  // and discard these, which is what made "prove you understand it" end in a
  // bare "Not yet".
  const [explanation, setExplanation] = useState("");
  const [misconceptionId, setMisconceptionId] = useState<string | null>(null);
  // The server's attribution of WHAT this answer demonstrated — "prove you
  // understand it" is a claim about autonomy, so it is the one thing this stage
  // must be able to say, and it was being discarded.
  const [demonstrated, setDemonstrated] = useState<{ mode?: string; hints?: number; source?: string; retained?: boolean } | null>(null);
  const [flare, setFlare] = useState<FlarePayload | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  /** This answer is held on the device and will be marked on reconnect. */
  const [saved, setSaved] = useState(false);
  const [nextId, setNextId] = useState<string | null>(null);
  const [servedAt, setServedAt] = useState(0);
  const [transferOk, setTransferOk] = useState<boolean | null>(null);

  // Screen 9 (§27): after mastery, ask the next-step engine what follows.
  // Hooks must run unconditionally — the effect no-ops outside the mastered
  // stage — so this lives at the top, before any early return.
  useEffect(() => {
    if (stage !== "mastered" || !conceptId || nextId) return;
    const id = loadLocalProfileId();
    if (!id) return;
    const subject = getConcept(conceptId)?.subject ?? "maths";
    let cancelled = false;
    (async () => {
      try {
        // "Based on today's work" must mean the student's real data: suggest
        // their weakest *reported* concept first. Unseen concepts default to
        // 0.2 mastery in the path engine, so the raw path would point a
        // student with history at stage-0 concepts they've long outgrown.
        try {
          const j = await progressFor(id, subject);
          const weak = (Object.entries(j.progress ?? {}) as Array<[string, { mastery?: number }]>)
            .filter(([cid, p]) => cid !== conceptId && (p.mastery ?? 0) < 0.65 && getConcept(cid)?.subject === subject)
            .sort((a, b) => (a[1].mastery ?? 0) - (b[1].mastery ?? 0))[0];
          if (weak) { if (!cancelled) setNextId(weak[0]); return; }
        } catch { /* a progress read we could not make falls through to the path */ }
        // Fallback for a brand-new student: the path engine's foundations-first pick.
        const pr = await pathFor(id, subject);
        if (cancelled) return;
        const first = pr.path?.find((s) => s.conceptId && s.conceptId !== conceptId);
        if (first) setNextId(first.conceptId);
      } catch { /* the suggestion is a bonus layer; never block the moment */ }
    })();
    return () => { cancelled = true; };
  }, [stage, conceptId, nextId]);

  async function match() {
    if (!text.trim() || busy) return;
    setBusy(true);
    setErr("");
    try {
      let j: Awaited<ReturnType<typeof matchText>>;
      try {
        j = await matchText(text);
      } catch (e) {
        setErr(e instanceof ApiError ? (e.code || `HTTP ${e.status}`) : `HTTP ?`);
        return;
      }
      if (j.match) {
        setConceptId(j.match.conceptId);
        setAltIds(j.alternatives.map((a) => a.conceptId));
        setUnsure(!j.match.confident);
      } else {
        setConceptId(null);
        setAltIds([]);
        setUnsure(true);
      }
      setStage("matched");
    } finally {
      setBusy(false);
    }
  }

  const c = conceptId ? getConcept(conceptId) : null;

  async function askTutor() {
    if (!conceptId) return;
    setBusy(true);
    try {
      try {
        // No id: this is the anonymous wedge, so the reply is concept-grounded
        // rather than grounded in a record the visitor may not have yet.
        const j = await tutorTurn({ conceptId, message: text.slice(0, 400), language: teachLang });
        setHint(j.reply ?? null);
      } catch { /* the hint is a bonus layer; never block the moment */ }
    } finally {
      setBusy(false);
    }
  }

  async function prove() {
    if (!conceptId) return;
    setBusy(true);
    setErr("");
    try {
      const question = await anonServe(conceptId, teachLang);
      if (!question) { setErr(t("common.error")); return; }
      setQ(question);
      setServedAt(Date.now());
      setPicked(null);
      setAnswerIndex(null);
      setCorrect(null);
      setExplanation("");
      setMisconceptionId(null);
      setDemonstrated(null);
      setFlare(null);
      setTransferOk(null);
      setSaved(false);
      setStage("proving");
    } finally {
      setBusy(false);
    }
  }

  /** Transfer: a genuinely different challenge — the serve request declares
   *  transfer intent, the server stages a harder question and attributes the
   *  grading. The client cannot claim credit for an ordinary practice draw. */
  async function proveTransfer() {
    if (!conceptId) return;
    setBusy(true);
    setErr("");
    try {
      const question = await anonServeTransfer(conceptId, teachLang);
      if (!question) { setErr(t("common.error")); return; }
      setQ(question);
      setServedAt(Date.now());
      setPicked(null);
      setAnswerIndex(null);
      setCorrect(null);
      setExplanation("");
      setMisconceptionId(null);
      setDemonstrated(null);
      setFlare(null);
      setTransferOk(null);
      setSaved(false);
      setStage("transfer");
    } finally {
      setBusy(false);
    }
  }

  /** One path for both response kinds (see the /try surface): the server reads
   *  the staged question's own kind, so the field here is the only difference. */
  async function submit(given:
    | { choiceIndex: number }
    | { numericAnswer: string }
    | { fractionAnswer: { numerator: string; denominator: string } }
    | { pairAnswer: { x: string; y: string } }) {
    if (!q || picked !== null || correct !== null || saved || busy) return;
    if ("choiceIndex" in given) setPicked(given.choiceIndex);
    setErr("");
    setSaved(false);
    setBusy(true);
    try {
      // No mode, no hint count: attribution is the server's (staged transfer
      // intent + its own hint ledger).
      const o = await anonAnswer(q.conceptId, q.id, given, teachLang, {
        ms: servedAt ? Date.now() - servedAt : undefined,
      });
      // Three outcomes, and offline is one of them: the answer is held on this
      // device and marked on reconnect, so the learner is told that instead of
      // being shown a verdict nobody has decided yet.
      if (o.kind === "offline") { setSaved(true); return; }
      if (o.kind === "error") {
        // A REFUSAL IS NOT A VERDICT: release the pick, or the chosen option
        // stays red and disabled while the page says the answer was not marked.
        setPicked(null);
        setErr(t("common.error"));
        return;
      }
      setCorrect(o.grade.correct);
      setAnswerIndex(o.grade.answerIndex);
      setExplanation(o.grade.explanation);
      setMisconceptionId(o.grade.misconceptionId);
      setDemonstrated(o.grade.demonstrated);
      setFlare(o.grade.flare);
      if (stage === "transfer") setTransferOk(o.grade.correct);
    } finally {
      setBusy(false);
    }
  }

  /** One control per response kind, shared by the PROVE and TRANSFER stages.
   *  The public wedge served fraction and coordinate items and drew four
   *  options for them, so the server refused the choice as "not a fraction" —
   *  the learner could pick the correct value and be told it was not marked.
   *  The lesson page already had the right controls; this brings the wedge onto
   *  the same switch instead of duplicating a second, narrower one. */
  const responseControl = (question: AnonPracticeQ) => {
    const locked = picked !== null || correct !== null || saved || busy;
    if (question.responseKind === "numeric") {
      return (
        <NumericAnswer
          questionId={question.id}
          unit={question.tolerance?.unit}
          disabled={locked}
          label={t("answer.label")}
          checkLabel={t("learn.check")}
          emptyHint={t("answer.needNumber")}
          onSubmit={(raw) => void submit({ numericAnswer: raw })}
        />
      );
    }
    if (question.responseKind === "fraction") {
      return (
        <FractionAnswer
          questionId={question.id}
          disabled={locked}
          label={t("answer.label")}
          checkLabel={t("learn.check")}
          emptyHint={t("answer.needNumber")}
          onSubmit={(given) => void submit({ fractionAnswer: given })}
        />
      );
    }
    if (question.responseKind === "pair") {
      return (
        <PairAnswer
          questionId={question.id}
          disabled={locked}
          label={t("answer.label")}
          checkLabel={t("learn.check")}
          emptyHint={t("answer.needNumber")}
          onSubmit={(given) => void submit({ pairAnswer: given })}
        />
      );
    }
    return (
      <div className="choices" lang="en" dir="ltr">
        {question.choices.map((ch, i) => {
          // No verdict until the server gives one.
          const cls =
            correct === null || picked === null ? "" :
            i === answerIndex ? "ok reveal" :
            i === picked ? "bad" : "";
          return (
            <button key={i} className={`choice ${cls}`} disabled={locked} onClick={() => void submit({ choiceIndex: i })}>
              <span className="mark" data-idx={String.fromCharCode(65 + i)} />
              <span className="choice-text"><MathText text={ch} /></span>
            </button>
          );
        })}
      </div>
    );
  };

  if (stage === "ask") {
    return (
      <main className="container narrow" style={{ paddingTop: 56 }}>
        <p className="eyebrow"><span className="no">?</span> {t("solve.eyebrow")}</p>
        <h1 className="visually-small">{t("solve.title")}</h1>
        <p className="lead">{t("solve.lead")}</p>
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("solve.placeholder")}
          style={{ width: "100%", marginTop: 18 }}
        />
        <div className="actions" style={{ marginTop: 14 }}>
          <button className="btn" disabled={busy || !text.trim()} onClick={() => void match()}>
            {t("solve.match")} →
          </button>
          <VoiceInput onText={(v) => setText((prev) => (prev ? `${prev} ${v}` : v))} lang={lang} />
        </div>
        {err && <p className="small" style={{ color: "var(--bad, #b00)" }}>{err}</p>}
        <p className="small muted" style={{ marginTop: 26 }}>
          {t("solve.noAccount")}
        </p>
      </main>
    );
  }

  if (stage === "matched") {
    return (
      <main className="container narrow" style={{ paddingTop: 56 }}>
        {c && !unsure && (
          <>
            <p className="eyebrow"><span className="no">✓</span> {t("solve.found")}</p>
            <h1 className="visually-small">{ctitle(lang, c.id)}</h1>
            <p className="lead">{cblurb(lang, c.id)}</p>
            <div className="note" style={{ marginTop: 14 }}>
              <span>{c.lesson.split(". ").slice(0, 2).join(". ")}.</span>
            </div>
            <div className="actions" style={{ marginTop: 18 }}>
              <button className="btn" disabled={busy} onClick={() => void prove()}>
                {t("solve.prove")} →
              </button>
              <button className="btn ghost" disabled={busy} onClick={() => void askTutor()}>
                {t("solve.stuck")}
              </button>
              <Link className="btn ghost" href={`/concepts/${c.id}`}>{t("solve.lesson")}</Link>
            </div>
          </>
        )}
        {unsure && (
          <>
            <p className="eyebrow"><span className="no">~</span> {t("solve.unsureTitle")}</p>
            <h1 className="visually-small">{c ? c.title : t("solve.unsureTitle")}</h1>
            <p className="lead">{t("solve.unsureLead")}</p>
            {altIds.length > 0 && (
              <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {altIds.map((aid) => {
                  const ac = getConcept(aid);
                  if (!ac) return null;
                  return (
                    <button key={aid} className="btn ghost small" onClick={() => { setConceptId(aid); setUnsure(false); setAltIds([]); }}>
                      {ctitle(lang, aid)}
                    </button>
                  );
                })}
              </div>
            )}
            {c && (
              <div className="actions" style={{ marginTop: 18 }}>
                <button className="btn" disabled={busy} onClick={() => void prove()}>
                  {t("solve.prove")} →
                </button>
                <Link className="btn ghost" href={`/concepts/${c.id}`}>{t("solve.lesson")}</Link>
              </div>
            )}
          </>
        )}
        {hint && (
          <div className="note" style={{ marginTop: 16 }}>
            <strong>{t("tutor.title")}</strong>
            <span><MathText text={hint} /></span>
          </div>
        )}
        {/* NO BACK ARROW. This starts the flow again with a fresh question; the
            arrow pointed backwards at the only control on the screen that moves
            forwards. */}
        <button className="btn ghost small" style={{ marginTop: 26 }} onClick={() => { setStage("ask"); setText(""); setHint(null); setConceptId(null); setUnsure(false); }}>
          {t("solve.another")} →
        </button>
      </main>
    );
  }

  if (stage === "proving" && q) {
    return (
      <main className="container narrow" style={{ paddingTop: 56 }}>
        <p className="eyebrow"><span className="no">✎</span> {t("solve.proveEyebrow")} · {t("solve.independentTag")}</p>
        <h1 className="visually-small">{t("solve.proveTitle")}</h1>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="qprompt" lang="en" dir="ltr">
            <PromptText text={q.prompt} figure={q.figure} />
            <SpeakButton text={q.prompt} lang="en" />
          </div>
          {/* Working first, answer second — and "prove you understand it" is a
              poor place to ask for steps with nowhere to put them. */}
          <WorkSheet
            questionId={q.id}
            label={t("work.label")}
            placeholder={t("work.ph")}
            note={t("work.note")}
            hideLabel={t("common.close")}
          />
          {responseControl(q)}
          {picked === null && correct === null && !saved && <StarterMode conceptId={q.conceptId} questionId={q.id} lang={lang} />}
          {correct !== null && (
            // Keyed by question, so the previous answer's working cannot sit
            // under a fresh verdict (see MarkedPanel).
            <MarkedPanel
              key={q.id}
              correct={correct}
              choices={q.choices}
              answerIndex={answerIndex}
              explanation={explanation}
              misconceptionId={misconceptionId}
              lang={lang}
              proof={verdictForGrade(demonstrated, correct)}
              t={t}
              correctLabel={t("learn.correct")}
              wrongLabel={t("learn.wrong")}
              answerLabel={t("fb.answerIs")}
              explainLabel={t("learn.explain")}
            />
          )}
          {flare && <MicroDiagnostic flare={flare} lang={lang} />}
          {saved && <p className="small muted">{t("offline.answerSaved")}</p>}
          {err && <p className="small">{err}</p>}
        </div>
        {correct && (
          <div className="actions" style={{ marginTop: 18 }}>
            <button className="btn" onClick={() => void proveTransfer()}>{t("solve.transferBtn")} →</button>
          </div>
        )}
      </main>
    );
  }

  if (stage === "transfer" && q) {
    return (
      <main className="container narrow" style={{ paddingTop: 56 }}>
        <p className="eyebrow"><span className="no">⇄</span> {t("solve.transferEyebrow")}</p>
        <h1 className="visually-small">{t("solve.transferTitle")}</h1>
        <div className="card" style={{ marginTop: 16 }}>
          <div className="qprompt" lang="en" dir="ltr">
            <PromptText text={q.prompt} figure={q.figure} />
            <SpeakButton text={q.prompt} lang="en" />
          </div>
          <WorkSheet
            questionId={q.id}
            label={t("work.label")}
            placeholder={t("work.ph")}
            note={t("work.note")}
            hideLabel={t("common.close")}
          />
          {responseControl(q)}
          {correct !== null && (
            <MarkedPanel
              key={q.id}
              correct={correct}
              choices={q.choices}
              answerIndex={answerIndex}
              explanation={explanation}
              misconceptionId={misconceptionId}
              lang={lang}
              proof={verdictForGrade(demonstrated, correct)}
              t={t}
              correctLabel={t("learn.correct")}
              wrongLabel={t("learn.wrong")}
              answerLabel={t("fb.answerIs")}
              explainLabel={t("learn.explain")}
            />
          )}
          {saved && <p className="small muted">{t("offline.answerSaved")}</p>}
          {err && <p className="small">{err}</p>}
        </div>
        {transferOk && (
          <div className="actions" style={{ marginTop: 18 }}>
            <button className="btn" onClick={() => setStage("mastered")}>{t("solve.masteredCta")} →</button>
          </div>
        )}
      </main>
    );
  }

  // stage === "mastered": the shareable moment, closed by the next-step
  // engine — "based on today's work, here's what I'd learn next" (§27, screen 9).
  const subject = c?.subject ?? "maths";
  const nextConcept = nextId ? getConcept(nextId) : null;
  return (
    <main className="container narrow" style={{ paddingTop: 56 }}>
      <p className="eyebrow"><span className="no">✓</span> {t("solve.masteredEyebrow")}</p>
      <h1 className="visually-small">{t("solve.masteredTitle")}</h1>
      <p className="lead">{c ? c.title : ""} · {t("solve.masteredLead")}</p>
      <div className="actions" style={{ marginTop: 18 }}>
        <Link className="btn" href={`/try/${conceptId}`}>{t("solve.challengeFriend")} →</Link>
        <Link className="btn ghost" href={`/concepts/${conceptId}`}>{t("solve.keepGoing")}</Link>
      </div>
      <p className="small muted" style={{ marginTop: 24 }}>{t("solve.teachPrompt")}</p>
      <div className="actions">
        <Link className="btn ghost small" href={`/concepts/${conceptId}`}>{t("solve.teachCta")}</Link>
      </div>
      {nextConcept && (
        <div className="card soft" style={{ marginTop: 22 }}>
          <p className="eyebrow" style={{ margin: 0 }}><span className="no">→</span> {t("solve.nextEyebrow")}</p>
          <p style={{ margin: "6px 0 2px", fontWeight: 700 }}>{ctitle(lang, nextConcept.id)}</p>
          <p className="small muted" style={{ margin: 0 }}>{cblurb(lang, nextConcept.id)}</p>
          <div className="actions">
            <Link className="btn small" href={`/concepts/${nextConcept.id}`}>
              {t("solve.nextCta")} →
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
