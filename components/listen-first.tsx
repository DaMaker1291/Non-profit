"use client";

import { useState } from "react";
import { speak } from "@/lib/access";
import { useAccess } from "@/components/access-provider";
import { useI18n } from "@/lib/client";
import { Icon } from "@/components/icons";
import VoiceInput from "@/components/voice-input";

/** Literacy-adaptive (§11): listen first, then say what you understood.
 *  Only prominent when read-aloud is on; otherwise a quiet helper. */
export default function ListenFirst({ lesson, lang: contentLang }: { lesson: string; lang?: string }) {
  const { prefs } = useAccess();
  const { t, lang } = useI18n();
  const [heard, setHeard] = useState("");
  if (!prefs.readAloud) return null;
  return (
    <section className="card" style={{ borderLeft: "4px solid var(--tick-green)" }}>
      <p className="eyebrow" style={{ margin: 0 }}>{t("listen.eyebrow")}</p>
      <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        {/* THE LESSON, NOT THE INTERFACE. The old call glued a translated
            "Listen:" sentence onto an English paragraph and read the pair in
            the interface language, so a Spanish learner heard English words
            with Spanish phonetics. Only the content is spoken, in the language
            the content is actually written in; the button label stays theirs. */}
        <button className="btn small" onClick={() => speak(lesson, contentLang ?? lang)}>
          <Icon name="sound" />
          {t("listen.play")}
        </button>
        <VoiceInput onText={(v) => setHeard(v)} lang={lang} />
      </div>
      {heard && <p className="small" style={{ marginTop: 8 }}>{t("listen.youSaid")} “{heard}” — {t("listen.nowTry")}</p>}
    </section>
  );
}
