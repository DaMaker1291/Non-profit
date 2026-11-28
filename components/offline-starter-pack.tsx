"use client";

// ── ONE TAP, ONE SUBJECT, NO SIGNAL NEEDED AFTERWARDS ───────────────────────
//
// `/offline` used to be a dead end for the learner this product is for: it said
// to build a plan on the dashboard while connected, so the one moment they had
// signal was spent reading an instruction they could not act on. This is the
// action that page was missing.
//
// It saves the MATHS PACK — every authored maths lesson the server offers —
// under this learner's own key. It is not a downloaded JSON file the browser
// cannot use: the same `saveOfflinePack` the offline lesson reads is the one
// writing here. Sizes are measured by the server from the exact pack bytes, so
// the button can say the data cost before the learner spends it.
//
// It deliberately does not call itself "Grade 7": the packs are complete
// lessons, not a claim that the whole grade is covered. The count and the size
// are facts; the course label is not invented.
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { loadLocalProfileId, loadLocalProfileSecret } from "@/lib/client";
import { offlinePack, offlinePackList, type OfflinePackList } from "@/lib/api/client";
import {
  localOfflinePacks,
  saveOfflinePack,
  type OfflinePack,
} from "@/lib/offline-pack";

type ListedConcept = OfflinePackList["concepts"][number];

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isMaths(concept: ListedConcept): boolean {
  return (concept.subject ?? "").toLowerCase() === "maths";
}

/** Ask the worker to cache the shell and its chunks. Fire-and-forget: a pack
 *  that saved successfully must not be reported as failed because the optional
 *  shell warm-up could not reach a worker. */
async function warmAppShell(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    registration?.active?.postMessage({ type: "cache-shell" });
  } catch { /* the pack is still on the device */ }
}

export default function OfflineStarterPack() {
  const [ready, setReady] = useState(false);
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [secret, setSecret] = useState<string | null>(null);
  const [list, setList] = useState<OfflinePackList | null>(null);
  const [saved, setSaved] = useState<OfflinePack[]>([]);
  const [online, setOnline] = useState(true);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const readSaved = (id: string | null) => setSaved(id ? localOfflinePacks(id) : []);

  useEffect(() => {
    const id = loadLocalProfileId();
    const s = loadLocalProfileSecret();
    setLearnerId(id);
    setSecret(s);
    setOnline(navigator.onLine);
    readSaved(id);
    setReady(true);

    let alive = true;
    const load = async () => {
      if (!id) return;
      try {
        const next = await offlinePackList(id, s);
        if (alive && Array.isArray(next.concepts)) setList(next);
      } catch {
        // Offline is the normal case for this page. The local packs are still
        // readable, and the control says what is needed rather than throwing.
      }
    };
    void load();

    const on = () => { setOnline(true); void load(); };
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    const refresh = () => readSaved(id);
    window.addEventListener("openmind:pack-ready", refresh);
    return () => {
      alive = false;
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      window.removeEventListener("openmind:pack-ready", refresh);
    };
  }, []);

  /** The maths lessons, or the first few lessons if this build has no maths
   *  pack — never an empty button with no explanation. */
  const starter = useMemo(() => {
    const all = list?.concepts ?? [];
    const maths = all.filter(isMaths);
    return maths.length > 0 ? maths : all.slice(0, 5);
  }, [list]);

  const packLabel = starter.length > 0 && starter.every(isMaths) ? "maths" : "starter";
  const savedIds = useMemo(() => new Set(saved.map((p) => p.conceptId)), [saved]);
  const starterSaved = useMemo(
    () => starter.filter((c) => savedIds.has(c.id)),
    [starter, savedIds],
  );
  const allSaved = starter.length > 0 && starterSaved.length === starter.length;
  const bytes = useMemo(
    () => starter.reduce((sum, c) => sum + (typeof c.bytes === "number" ? c.bytes : 0), 0),
    [starter],
  );
  const size = formatBytes(bytes);
  const firstListed = starterSaved[0];
  const firstSaved = saved.find((p) => starter.some((c) => c.id === p.conceptId));
  const firstId = firstListed?.id ?? firstSaved?.conceptId;
  const firstTitle = firstListed?.title ?? firstSaved?.title ?? "";

  async function saveAll() {
    if (!learnerId || !secret || busy || starter.length === 0) return;
    setBusy(true);
    setDone(0);
    setError("");
    setMessage("");
    let completed = 0;
    try {
      for (const concept of starter) {
        if (savedIds.has(concept.id)) continue;
        const raw = await offlinePack(learnerId, secret, concept.id);
        if (!saveOfflinePack(learnerId, raw as unknown as OfflinePack)) {
          throw new Error("This browser could not store the pack. It may be full — remove something and try again.");
        }
        completed += 1;
        setDone(completed);
      }
      readSaved(learnerId);
      setMessage(
        `Saved ${starter.length} ${packLabel} ${starter.length === 1 ? "lesson" : "lessons"}${size ? ` (${size})` : ""}. They now open with no connection.`,
      );
      // The page shell is as important as the pack: HTML without its chunks is
      // a blank screen offline. The worker handles this in the background so
      // the save is not held up by optional shell files.
      void warmAppShell();
      // The offline page's own snapshot reader listens for this; it costs
      // nothing when no snapshot exists.
      window.dispatchEvent(new Event("openmind:pack-ready"));
    } catch (e) {
      readSaved(learnerId);
      setError(
        `${e instanceof Error ? e.message : "The pack could not be saved."}${completed > 0 ? ` ${completed} of ${starter.length} lessons were saved.` : ""}`,
      );
    } finally {
      setBusy(false);
    }
  }

  // The server cannot know whether this browser already has a learner. Do not
  // say "start a profile" during the one paint before localStorage is read —
  // that would tell an existing learner their setup had vanished.
  if (!ready) {
    return (
      <section className="card" aria-labelledby="offline-starter-title" style={{ marginBottom: 18 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Offline pack</p>
        <h2 id="offline-starter-title" style={{ margin: "6px 0 4px", fontSize: 20 }}>Save lessons for no signal</h2>
        <p className="small muted" style={{ margin: 0 }}>Checking this device…</p>
      </section>
    );
  }

  if (!learnerId) {
    return (
      <section className="card" aria-labelledby="offline-starter-title" style={{ marginBottom: 18 }}>
        <p className="eyebrow" style={{ margin: 0 }}>Offline pack</p>
        <h2 id="offline-starter-title" style={{ margin: "6px 0 4px", fontSize: 20 }}>Save lessons for no signal</h2>
        <p className="small" style={{ margin: "0 0 10px" }}>
          Start a profile first. It is free, and you do not need an account.
        </p>
        <Link href="/onboarding" className="btn">Start learning →</Link>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="offline-starter-title" style={{ marginBottom: 18 }} data-offline-starter>
      <p className="eyebrow" style={{ margin: 0 }}>Offline pack</p>
              <h2 id="offline-starter-title" style={{ margin: "6px 0 4px", fontSize: 20 }}>
        Save lessons for no signal
      </h2>
      <p className="small" style={{ margin: "0 0 10px" }}>
        Download once on Wi-Fi. After that, the lessons open with no signal, and
        your answers are marked on this phone. They sync when you next connect.
      </p>

      {!online && !allSaved && (
        <p className="note small" role="status" style={{ marginBottom: 10 }}>
          You are offline. Connect once to save the pack; the lessons already on this phone still work.
        </p>
      )}

      {message && <p className="small" role="status" style={{ marginBottom: 10 }}>{message}</p>}
      {error && <p className="small" role="alert" style={{ marginBottom: 10, color: "var(--margin-red)" }}>{error}</p>}

      {allSaved ? (
        <div>
          <p className="small" style={{ margin: "0 0 10px" }}>
            <b>{packLabel === "maths" ? "Maths" : "Starter pack"} is on this phone.</b> {starter.length} {starter.length === 1 ? "lesson" : "lessons"}
            {size ? ` · ${size}` : ""}.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {firstId && (
              <Link className="btn" href={`/offline/study?concept=${encodeURIComponent(firstId)}`}>
                Open {firstTitle} →
              </Link>
            )}
            <Link className="btn ghost" href="/offline/study">Choose another lesson</Link>
          </div>
        </div>
      ) : starter.length === 0 ? (
        saved.length > 0 ? (
          <div>
            <p className="small" style={{ margin: "0 0 8px" }}><b>On this phone now:</b></p>
            {saved.map((p) => (
              <p key={p.conceptId} style={{ margin: "6px 0" }}>
                <Link className="btn ghost small" href={`/offline/study?concept=${encodeURIComponent(p.conceptId)}`}>
                  {p.title} →
                </Link>
              </p>
            ))}
          </div>
        ) : (
          <p className="small muted" style={{ margin: 0 }}>
            {online
              ? "No downloadable lessons are listed for this profile yet."
              : "Connect once to load the lesson list. Nothing is lost."}
          </p>
        )
      ) : (
        <div>
          <button className="btn" type="button" onClick={() => void saveAll()} disabled={busy || !online}>
            {busy
              ? `Saving ${Math.min(done + 1, starter.length)} of ${starter.length}…`
              : `Save ${packLabel} for offline${size ? ` · ${starter.length} lessons · ${size}` : ""}`}
          </button>
          <p className="small muted" style={{ margin: "8px 0 0" }}>
            {starterSaved.length > 0
              ? `${starterSaved.length} of ${starter.length} already on this phone. `
              : ""}
            Works with no internet. You can remove it from this phone at any time.
          </p>
        </div>
      )}
    </section>
  );
}
