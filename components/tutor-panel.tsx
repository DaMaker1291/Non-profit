"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE TUTOR, AS A PANEL (§tutor).
//
// It used to be a separate page: to ask one question about the problem on
// screen, a learner had to leave the problem. That is the wrong shape for the
// whole feature — the tutor is a companion to the work, so it sits beside the
// question on a laptop and slides over it on a phone, and the question is
// never replaced by a chat window.
//
// Three things it must always know, and always shows: the concept it is
// grounded in, the question on screen, and the learner's own level. The
// concept and the level are read from the learner's record server-side
// (lib/server/tutor.ts); the question is the one actually in front of them.
//
// And one rule it must never break: a reply carries its own disclosure. If the
// answer came from OpenMind's deterministic tutor rather than a model, it says
// so on the reply — a screen that labels both "Tutor" and implies intelligence
// where there was a lookup is lying to a thirteen-year-old (§11).
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from "react";
import { loadLocalProfileId, useI18n } from "@/lib/client";
import { tutorTurn } from "@/lib/api/client";
import { fill } from "@/lib/i18n-core";
import { ctitle } from "@/lib/content-i18n";
import { disclosureKey } from "@/lib/tutor-context";
import VoiceInput from "@/components/voice-input";
import MathText from "@/components/math-text";

interface Turn {
  role: "you" | "tutor";
  text: string;
  labelKey?: string;
  why?: string;
}

/** The grounding line, rendered from the payload — the client never composes
 *  the reason a decision was made.
 *
 *  IT IS ABOUT THE QUESTION ON SCREEN, so it is built from the FOCUS and the
 *  serve reason, not from the learner's NEXT STEP. It used to read
 *  `decision.title`/`decision.reason`, and on a live screen those are usually —
 *  but not always — the same concept. Measured on the linear-equations panel of
 *  a learner whose next step was quadratics, the line under every reply read
 *  "OpenMind put **Quadratic equations** in front of you because: …" while the
 *  screen was solving 3x + 5 = 20. The payload keeps the two apart deliberately
 *  (lib/server/tutor.ts: focus = what they opened, decision = the next step), and
 *  the sentence "put X in front of you" is a claim about the screen, so it must
 *  not borrow the next step's subject. The next step is a card on Home and in the
 *  session result; it is not this line's business. */
function whyLine(grounding: unknown, t: (k: string) => string, conceptTitle: string): string | undefined {
  const g = grounding as { focus?: { title?: string }; serveReason?: string | null } | null;
  const reason = g?.serveReason;
  if (!reason) return undefined;
  // THE REASON IS A KEY, NOT A SENTENCE. `serveReason` is one of
  // fresh/steady/stretch/repair, and this line interpolated it raw — so the
  // panel read "because: fresh" while the strip beside the question read "your
  // course level — nothing has been measured on this idea yet" in the same
  // breath. It is the same field the strip translates, so it is translated the
  // same way; the panel and the strip must never word one reason two ways.
  return fill(t("tutor.whyThis"), { concept: g?.focus?.title || conceptTitle, reason: t(`target.${reason}`) });
}

export default function TutorPanel({
  conceptId,
  questionText,
  questionNumber,
  open,
  onToggle,
}: {
  conceptId: string;
  /** The question currently on screen, so the tutor's context is the real one. */
  questionText?: string;
  questionNumber?: string;
  /** Phone only: the sheet is closed until tapped open. Ignored on desktop. */
  open?: boolean;
  onToggle?: () => void;
}) {
  const { t, lang } = useI18n();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo(0, 1e6);
  }, [turns.length, open]);

  async function send(message: string) {
    const body = message.trim();
    if (!body || busy) return;
    setBusy(true);
    setText("");
    setTurns((prev) => [...prev, { role: "you", text: body }]);
    try {
      // The turn is grounded in the learner's OWN projection, which is why the
      // id travels with it — the operation attaches the capability, so this
      // panel never handles the token. The question in front of the learner
      // rides along as CONTEXT, never as an instruction.
      const payload = await tutorTurn({
        conceptId,
        message: body,
        // The question on screen travels as its OWN field, not glued onto the
        // learner's sentence: a tutor that reads "what is the capital of
        // France? [question: 3/4 + 2/5]" cannot tell what the learner said
        // from what the page said.
        question: questionText ? questionText.slice(0, 300) : undefined,
        language: lang,
        id: loadLocalProfileId(),
      });
      setTurns((prev) => [...prev, {
        role: "tutor",
        text: payload.reply ?? "…",
        labelKey: disclosureKey(payload),
        why: whyLine(payload.grounding, t, ctitle(lang, conceptId)),
      }]);
    } catch {
      setTurns((prev) => [...prev, { role: "tutor", text: t("tutor.err") }]);
    } finally {
      setBusy(false);
    }
  }

  // THREE STARTERS, and each one is a request the offline tutor already knows
  // how to answer WITHOUT giving the answer away: a hint (it points at the
  // question's own four-level ladder), the idea said once (the `explain` move),
  // and a worked example of a DIFFERENT question (the `example` move). On a
  // phone, typing a maths sentence is the slowest thing on the screen, so the
  // first thing a learner meets should be a tap that lands somewhere useful.
  //
  // "What is this testing?" was the first chip and it is a phrase a product uses
  // internally, not one a fourteen-year-old would type. The sentence below says
  // the same request in the learner's own words, and lib/socratic.ts recognises
  // it in every language the chip is authored in.
  const starters = [t("ask.hint"), t("ask.explainQ"), t("ask.workThrough")];

  return (
    <>
      {/* The phone's door to the panel: one button in the thumb's reach. */}
      {!open && (
        <button type="button" className="tutor-fab" onClick={() => onToggle?.()}>
          <span aria-hidden="true">?</span> {t("learn.ask")}
        </button>
      )}

      <aside className="tutor-panel" data-open={open ? "true" : "false"} aria-label={t("tutor.title")}>
        <div className="tutor-head">
          <b>{t("tutor.title")}</b>
          {/* The three things the tutor's context is built from, on screen. */}
          <span className="tutor-where">{ctitle(lang, conceptId)}</span>
          <button type="button" className="tutor-close" onClick={() => onToggle?.()}>{t("common.close")}</button>
        </div>

        {questionText && (
          <p className="small muted tutor-asking" style={{ margin: 0, padding: "10px var(--s2) 0" }}>
            {questionNumber && <span className="mono">{questionNumber} · </span>}
            <MathText text={questionText.length > 90 ? `${questionText.slice(0, 90)}…` : questionText} />
          </p>
        )}

        <div className="tutor-body" ref={scroller}>
          {turns.length === 0 && <p className="small muted" style={{ margin: 0 }}>{t("tutor.sub")}</p>}
          {turns.map((turn, i) => (
            <div key={i} className={`msg ${turn.role === "you" ? "me" : "tutor"}`}>
              <span className="who">{turn.role === "you" ? t("tutor.you") : t("tutor.title")}</span>
              {turn.text}
              {turn.why && <span className="small muted" style={{ display: "block", marginTop: 6 }}>{turn.why}</span>}
              {/* Who answered, on every reply, or nothing at all. */}
              {turn.labelKey && <span className="small muted" style={{ display: "block", marginTop: 4 }}>{t(turn.labelKey)}</span>}
            </div>
          ))}
          {busy && <div className="msg tutor"><span className="who">…</span></div>}
        </div>

        <div className="tutor-starters">
          {starters.map((s) => (
            <button key={s} type="button" className="chip" disabled={busy} onClick={() => void send(s)}>
              {s}
            </button>
          ))}
        </div>

        <form
          className="tutor-form"
          onSubmit={(e) => { e.preventDefault(); void send(text); }}
        >
          <label className="visually-hidden" htmlFor={`tutor-${conceptId}`}>{t("tutor.ph")}</label>
          <textarea
            id={`tutor-${conceptId}`}
            value={text}
            rows={2}
            placeholder={t("tutor.ph")}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(text); }
            }}
          />
          <VoiceInput compact onText={(v) => setText((p) => (p ? `${p} ${v}` : v))} lang={lang} />
          <button type="submit" className="btn" disabled={busy || !text.trim()}>{t("learn.ask")}</button>
        </form>
      </aside>
    </>
  );
}
