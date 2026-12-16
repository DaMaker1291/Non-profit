"use client";

// ─────────────────────────────────────────────────────────────────────────────
// The learning link. "Can you solve this?" — a friend's challenge lands
// straight on a live generated question for the concept. No account, no
// landing page, no pitch. Answer it and OpenMind teaches; the wedge takes
// over from there. Grading is server-side: the visitor's answer is recorded
// against a lazily created anonymous profile.
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "@/lib/client";
import { getConcept } from "@/lib/genome";
import { ctitle, cblurb } from "@/lib/content-i18n";
import { anonServe, anonAnswer } from "@/lib/anon-practice";
import type { AnonPracticeQ } from "@/lib/anon-practice";
import MicroDiagnostic from "@/components/micro-diagnostic";
import SpeakButton from "@/components/speak-button";
import PromptText from "@/components/prompt-text";
import MathText from "@/components/math-text";
import NumericAnswer from "@/components/numeric-answer";
import FractionAnswer from "@/components/fraction-answer";
import PairAnswer from "@/components/pair-answer";
import MarkedPanel from "@/components/marked-panel";
import WorkSheet from "@/components/work-sheet";
import { verdictForGrade } from "@/lib/proof";
import type { FlarePayload } from "@/lib/microdiag";

export default function TryConceptPage() {
  const params = useParams<{ concept: string }>();
  const conceptId = params?.concept ?? "";
  const { t, lang } = useI18n();
  const c = getConcept(conceptId);
  const [q, setQ] = useState<AnonPracticeQ | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  // The teaching the server sent WITH the verdict. This page used to receive
  // both and drop both, so a stranger's first answer was answered with a bare
  // "Not yet". Held here and handed to MarkedPanel.
  const [explanation, setExplanation] = useState("");
  const [misconceptionId, setMisconceptionId] = useState<string | null>(null);
  // The server's attribution of WHAT this answer demonstrated. Dropped here
  // until now, which is why a visitor was never told their work was
  // independent while the same answer on /learn said so.
  const [demonstrated, setDemonstrated] = useState<{ mode?: string; hints?: number; source?: string; retained?: boolean } | null>(null);
  const [flare, setFlare] = useState<FlarePayload | null>(null);
  // Start busy: the first render is before the fetch effect runs. With false
  // here the server HTML painted "Something went wrong" and a child on slow 3G
  // saw an error page for several seconds before the question appeared.
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");
  /** The answer is held on this device and will be marked on reconnect. Not an
   *  error, and not a verdict — a third outcome, said in the learner's words. */
  const [saved, setSaved] = useState(false);

  const load = useCallback(async () => {
    if (!c) return;
    setBusy(true);
    try {
      const question = await anonServe(conceptId, lang);
      setQ(question);
      setPicked(null);
      setAnswerIndex(null);
      setCorrect(null);
      setExplanation("");
      setMisconceptionId(null);
      setDemonstrated(null);
      setFlare(null);
      setSaved(false);
      setErr("");
    } finally {
      setBusy(false);
    }
  }, [c, conceptId, lang]);

  useEffect(() => { void load(); }, [load]);

  /** One path for both response kinds: the consequence of an answer is the
   *  same whichever way it was given, and only the field the server reads
   *  differs. */
  async function submit(given: { choiceIndex: number } | { numericAnswer: string } | { fractionAnswer: { numerator: string; denominator: string } } | { pairAnswer: { x: string; y: string } }) {
    if (!q || picked !== null || correct !== null || saved || busy) return;
    if ("choiceIndex" in given) setPicked(given.choiceIndex);
    setErr("");
    setSaved(false);
    setBusy(true);
    try {
      const o = await anonAnswer(q.conceptId, q.id, given, lang);
      if (o.kind === "offline") { setSaved(true); return; }
      if (o.kind === "error") {
        // A REFUSAL IS NOT A VERDICT. This used to leave the chosen option in
        // the "bad" red state while `answerIndex` was still null — the page
        // drew a ✗ for an answer the server had not marked, and every option
        // stayed disabled, so the instruction "try it again" was impossible to
        // follow. Release the pick; the error sentence is the only verdict.
        setPicked(null);
        // A REFUSAL IS NOT AN OFFLINE SAVE. A 401/403 is the server declining
        // to write this device's profile — the sentence for that is the one the
        // enrolment form already uses, and it is true here too: nothing was
        // erased, this browser cannot reach that record. Anything else is said
        // as what it is: not marked, not saved.
        setErr(o.status === 401 || o.status === 403 ? t("onb.errNotYours") : t("try.notSaved"));
        return;
      }
      setCorrect(o.grade.correct);
      setAnswerIndex(o.grade.answerIndex);
      setExplanation(o.grade.explanation);
      setMisconceptionId(o.grade.misconceptionId);
      setDemonstrated(o.grade.demonstrated);
      setFlare(o.grade.flare);
    } finally {
      setBusy(false);
    }
  }

  if (!c) {
    return (
      <main className="container narrow" style={{ paddingTop: 56 }}>
        <p className="eyebrow"><span className="no">!</span> 404</p>
        <h1 className="visually-small">{t("learn.notFound")}</h1>
        <Link className="btn ghost" href="/solve">{t("solve.eyebrow")}</Link>
      </main>
    );
  }

  return (
    <main className="container narrow" style={{ paddingTop: 56 }}>
      <p className="eyebrow"><span className="no">→</span> {t("try.eyebrow")}</p>
      <h1 className="visually-small">{t("try.title")}</h1>
      <p className="lead">{ctitle(lang, c.id)} — {cblurb(lang, c.id)}</p>
      {/* A challenge is not a lesson. A visitor who does not yet know the method
          needs a door to the teaching BEFORE the question, not only after a
          wrong answer; the lesson is where the worked example and practice
          live. */}
      <Link className="btn ghost" href={`/concepts/${c.id}`} style={{ marginTop: 12 }}>
        {t("try.learnMore")} →
      </Link>
      {q && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="qprompt" lang="en" dir="ltr">
            <PromptText text={q.prompt} figure={q.figure} />
            {/* The bank is English, so the voice is: see SpeakButton. */}
            <SpeakButton text={q.prompt} lang="en" fallback />
          </div>
          {/* Somewhere to work, before the place to answer. It never leaves the
              browser (components/work-sheet.tsx) and the sheet says so. */}
          <WorkSheet
            questionId={q.id}
            label={t("work.label")}
            placeholder={t("work.ph")}
            note={t("work.note")}
            hideLabel={t("common.close")}
          />
          {/* THE SERVER'S RESPONSE KIND DECIDES THE CONTROL. This page used to
              render choices for every non-numeric item, including a `fraction`
              item whose server contract requires a numerator and denominator. A
              learner could pick the correct option and be answered with
              `400 not a fraction` — and, before the verdict guard above, a red
              ✗. The controls are the same ones the lesson page uses, so a
              public challenge is answered the same way as signed-in practice. */}
          {q.responseKind === "numeric" ? (
            <NumericAnswer
              questionId={q.id}
              unit={q.tolerance?.unit}
              disabled={picked !== null || correct !== null || saved || busy}
              label={t("answer.label")}
              checkLabel={t("learn.check")}
              emptyHint={t("answer.needNumber")}
              onSubmit={(raw) => void submit({ numericAnswer: raw })}
            />
          ) : q.responseKind === "fraction" ? (
            <FractionAnswer
              questionId={q.id}
              disabled={picked !== null || correct !== null || saved || busy}
              label={t("answer.label")}
              checkLabel={t("learn.check")}
              emptyHint={t("answer.needNumber")}
              onSubmit={(given) => void submit({ fractionAnswer: given })}
            />
          ) : q.responseKind === "pair" ? (
            <PairAnswer
              questionId={q.id}
              disabled={picked !== null || correct !== null || saved || busy}
              label={t("answer.label")}
              checkLabel={t("learn.check")}
              emptyHint={t("answer.needNumber")}
              onSubmit={(given) => void submit({ pairAnswer: given })}
            />
          ) : (
            <div className="choices" lang="en" dir="ltr">
              {q.choices.map((ch, i) => {
                // NO VERDICT UNTIL THE SERVER GIVES ONE. `picked` records what
                // the learner chose; it is not evidence the choice was wrong.
                // When marking failed, `answerIndex` and `correct` are still
                // null, so the chosen option must look neutral — a red ✗ here
                // told a learner their correct 19/15 was wrong.
                const cls =
                  correct === null || picked === null ? "" :
                  i === answerIndex ? "ok reveal" :
                  i === picked ? "bad" : "";
                return (
                  <button key={i} className={`choice ${cls}`} disabled={picked !== null || correct !== null || saved || busy} onClick={() => void submit({ choiceIndex: i })}>
                    <span className="mark" data-idx={String.fromCharCode(65 + i)} />
                    <span className="choice-text"><MathText text={ch} /></span>
                  </button>
                );
              })}
            </div>
          )}
          {correct !== null && (
            // Keyed by question: a re-serve remounts the panel, so the previous
            // answer's working can never sit under a fresh verdict.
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
      )}
      {!q && <p className="muted small">{busy ? t("common.loading") : t("common.error")}</p>}
      {correct !== null && (
        <div className="actions" style={{ marginTop: 18 }}>
          {correct ? (
            <Link className="btn" href={`/concepts/${c.id}`}>{t("try.learnMore")} →</Link>
          ) : (
            <Link className="btn" href={`/concepts/${c.id}`}>{t("try.fixIt")} →</Link>
          )}
          <button className="btn ghost" onClick={() => void load()}>{t("try.again")}</button>
        </div>
      )}
    </main>
  );
}
