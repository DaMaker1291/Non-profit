"use client";

// ─────────────────────────────────────────────────────────────────────────────
// ONE LESSON OPEN, ONCE PER TAB.
//
// The id is 16 random bytes, made in this tab and kept in sessionStorage. It is
// not a cookie, not a device id and not derived from anything about the person.
// Clear the tab and the next visit is a new, unrelated session — that is what
// "cookieless" costs, and it is the honest limit of this count.
//
// The request goes through the app's one API seam (lib/api/client.ts), so a
// component never names a door or reaches the network itself. A failed count is
// silent: the lesson must work whether or not stats do.
// ─────────────────────────────────────────────────────────────────────────────
import { useEffect } from "react";
import { recordUsageOpen } from "@/lib/api/client";
import { isUsageSubject } from "@/lib/usage";

const SESSION_KEY = "openmind:usage-session";

function randomId(): string {
  try {
    const c = globalThis.crypto;
    if (!c) return "";
    if (typeof c.randomUUID === "function") return c.randomUUID().replace(/-/g, "").toLowerCase();
    const bytes = new Uint8Array(16);
    c.getRandomValues(bytes);
    return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return "";
  }
}

export default function UsagePing({
  subject,
  conceptId,
  lang,
}: {
  subject: string;
  conceptId: string;
  lang: string;
}) {
  useEffect(() => {
    if (!isUsageSubject(subject)) return;
    if (!/^[a-z0-9][a-z0-9-]{1,63}$/.test(conceptId)) return;
    const language = /^[A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,8}){0,2}$/.test(lang) ? lang : "en";
    try {
      let sessionId = window.sessionStorage.getItem(SESSION_KEY);
      if (!sessionId) {
        sessionId = randomId();
        if (!sessionId) return;
        window.sessionStorage.setItem(SESSION_KEY, sessionId);
      }
      const counted = `openmind:usage:${subject}/${conceptId}`;
      if (window.sessionStorage.getItem(counted)) return;
      window.sessionStorage.setItem(counted, "1");
      void recordUsageOpen({ sessionId, subject, conceptId, lang: language }).catch(() => {
        // The lesson still works; the next visit may count instead.
        window.sessionStorage.removeItem(counted);
      });
    } catch {
      // A private window with storage disabled simply is not counted.
    }
  }, [subject, conceptId, lang]);

  return null;
}

