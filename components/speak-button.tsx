"use client";

// ─────────────────────────────────────────────────────────────────────────────
// The speak button (§2, §11). A tiny 🔈 control that reads curriculum text
// aloud through the device's own speech engine — free, offline, no AI call.
// With read-aloud enabled it can auto-read on mount (the literacy-adaptive
// path: listen first, then answer), and it never renders on devices without
// a speech engine — honest degradation, not a dead button.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { hasVoiceFor, speak, speakableText, speechSupported, stopSpeaking } from "@/lib/access";
import { useAccess } from "@/components/access-provider";
import { Icon } from "@/components/icons";
import { useI18n } from "@/lib/client";

export default function SpeakButton({ text, lang, auto, label, fallback }: {
  text: string;
  /** THE LANGUAGE OF `text`, not of the interface. A lesson is English long
   *  after the buttons are Urdu, and handing an English sentence to a Urdu
   *  voice produces sounds, not words — the exact failure read-aloud exists to
   *  prevent. Omitted means the text really is in the interface language. */
  lang?: string;
  auto?: boolean;
  /** A visible label, for the one place a reader may not know what a speaker
   *  glyph means. Omitted everywhere else, so the control stays the small
   *  inline icon those callers already have. */
  label?: string;
  /** When this browser has no speech engine, say so instead of disappearing.
   *  A control that vanishes is indistinguishable from a feature that was never
   *  there; the public lesson uses this so read-aloud cannot be silently
   *  promised. */
  fallback?: boolean;
}) {
  const { prefs } = useAccess();
  const { t, lang: uiLang } = useI18n();
  const speakLang = lang ?? uiLang;
  const clean = speakableText(text);
  // Mount gate: the server renders null (no engine there); the first client
  // paint must match it exactly, then enable. Otherwise hydration mismatches.
  // `null` means "not checked yet", which is different from "not supported".
  // A speech ENGINE is not a VOICE for this text. Every major engine ships
  // without some languages, and handing English text to the only installed
  // voice produces sounds, not words. Wait for the voice list, and re-check when
  // the browser installs or reports voices late.
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => {
    if (!speechSupported()) { setSupported(false); return; }
    const check = () => setSupported(hasVoiceFor(speakLang));
    check();
    const synth = window.speechSynthesis;
    synth.addEventListener?.("voiceschanged", check);
    return () => synth.removeEventListener?.("voiceschanged", check);
  }, [speakLang]);

  useEffect(() => {
    if (auto && prefs.readAloud && clean && supported) speak(clean, speakLang);
  }, [auto, prefs.readAloud, clean, speakLang, supported]);

  // Leaving the page stops the reading — a student who navigates away must
  // never keep hearing a question they can no longer see.
  useEffect(() => () => stopSpeaking(), []);

  if (supported === null) return null;
  if (!supported) {
    return fallback ? (
      <span className="small muted" role="note" data-speech-fallback="1">
        Read-aloud is not available for this text on this device. The lesson text is still fully
        readable.
      </span>
    ) : null;
  }
  return (
    <button
      className={`speak-btn${label ? " with-label" : ""}`}
      aria-label={label ?? t("speak.aria")}
      title={label ?? t("speak.aria")}
      onClick={() => speak(clean, speakLang)}
    >
      <Icon name="sound" />
      {label && <span>{label}</span>}
    </button>
  );
}
