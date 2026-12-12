"use client";

// ONE LESSON, ON THE PHONE, WITH NO SIGNAL.
//
// The button prints the measured data cost before the learner taps, then shows
// how many audio frames have arrived. The pack JSON is stored with the audio
// Blobs in IndexedDB (lib/lesson-store.ts), not in the Cache API: a browser may
// evict a cached response, and a lesson a learner saved is not a cache.
//
// Everything the lesson needs travels: teaching text, the plan's picture, every
// spoken frame with its picture and words, the authored check with its answers,
// and three marked practice questions. Nothing is fetched to open it later.
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { loadLocalProfileId, loadLocalProfileSecret } from "@/lib/client";
import { ApiError, lessonAudioBlob, offlinePack, offlinePackMeta, type OfflineLessonMeta } from "@/lib/api/client";
import type { OfflinePack } from "@/lib/offline-pack";
import { askToKeep, deleteStoredLesson, getStoredLesson, saveStoredLesson } from "@/lib/lesson-store";

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

async function warmOfflineShell(): Promise<void> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    registration?.active?.postMessage({ type: "cache-shell" });
  } catch { /* the lesson is still stored; the shell warms on the next visit */ }
}

export default function LessonDownload({
  subject,
  conceptId,
  title,
}: {
  subject: string;
  conceptId: string;
  title: string;
}) {
  const [ready, setReady] = useState(false);
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [meta, setMeta] = useState<OfflineLessonMeta | null>(null);
  const [metaState, setMetaState] = useState<"loading" | "ready" | "failed">("loading");
  const [savedBytes, setSavedBytes] = useState<number | null>(null);
  const [online, setOnline] = useState(true);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(0);
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const readStored = useCallback(async (id: string) => {
    const record = await getStoredLesson(id, conceptId).catch(() => null);
    setSavedBytes(record?.bytes ?? null);
  }, [conceptId]);

  useEffect(() => {
    const id = loadLocalProfileId();
    const secret = loadLocalProfileSecret();
    setLearnerId(id);
    setOnline(navigator.onLine);
    setReady(true);
    if (!id) return;
    void readStored(id);
    if (!navigator.onLine) return;
    void offlinePackMeta(id, secret, conceptId)
      .then((m) => { setMeta(m); setMetaState("ready"); })
      .catch(() => setMetaState("failed"));

    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, [conceptId, readStored]);

  async function download() {
    if (!learnerId || busy) return;
    const secret = loadLocalProfileSecret();
    setBusy(true);
    setError("");
    setMessage("");
    setDone(0);
    setTotal(0);
    try {
      const raw = await offlinePack(learnerId, secret, conceptId);
      const pack = raw as unknown as OfflinePack;
      const frames = pack.frames ?? [];
      setTotal(frames.length);
      const audio: Record<string, Blob> = {};
      let audioSize = 0;
      for (const [i, frame] of frames.entries()) {
        let blob: Blob;
        try { blob = await lessonAudioBlob(frame.audio); }
        catch { throw new Error(`Frame ${i + 1} of ${frames.length} did not download.`); }
        if (blob.size === 0) throw new Error(`Frame ${i + 1} of ${frames.length} was empty.`);
        audio[frame.id] = blob;
        audioSize += blob.size;
        setDone(i + 1);
      }
      const jsonBytes = new Blob([JSON.stringify(pack)]).size;
      await saveStoredLesson({
        learnerId,
        conceptId,
        title: pack.title || title,
        subject: pack.subject ?? subject,
        bytes: jsonBytes + audioSize,
        savedAt: Date.now(),
        pack,
        audio,
      });
      // Best effort, and never a reason to call a saved lesson unsaved.
      void askToKeep();
      void warmOfflineShell();
      setSavedBytes(jsonBytes + audioSize);
      setMessage("Saved on this phone. It opens with no connection.");
      window.dispatchEvent(new Event("openmind:lesson-saved"));
    } catch (e) {
      // A concept with no authored pack is a fact about the lesson, not a
      // failure of the phone. Say which one it is.
      setError(e instanceof ApiError && e.code === "not an offline lesson"
        ? "This lesson is not ready to save yet. The lessons with a full authored pack can be saved."
        : e instanceof Error ? e.message : "The lesson could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!learnerId) return;
    await deleteStoredLesson(learnerId, conceptId).catch(() => { /* already gone */ });
    setSavedBytes(null);
    setMessage("Removed from this phone.");
    window.dispatchEvent(new Event("openmind:lesson-saved"));
  }

  if (!ready) {
    return <p className="small muted" data-lesson-download>Checking this phone…</p>;
  }

  if (!learnerId) {
    return (
      <p className="small muted" data-lesson-download>
        <Link href="/onboarding">Set up a free profile</Link> to save this lesson on the phone.
      </p>
    );
  }

  const size = formatBytes(meta?.totalBytes ?? 0);
  const storedSize = formatBytes(savedBytes ?? 0);

  return (
    <section className="card soft" data-lesson-download aria-label="Save this lesson on the phone" style={{ marginBottom: 14 }}>
      {savedBytes !== null ? (
        <>
          <p className="small" style={{ margin: 0 }} data-lesson-saved>
            <b>Saved on this phone</b>{storedSize ? ` · ${storedSize}` : ""}. No connection is needed to open it.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            <Link className="btn small" href={`/offline/study?concept=${encodeURIComponent(conceptId)}`}>
              Open offline lesson →
            </Link>
            <button type="button" className="btn ghost small" onClick={() => void remove()}>
              Delete from this phone
            </button>
          </div>
        </>
      ) : (
        <>
          <button
            type="button"
            className="btn"
            onClick={() => void download()}
            disabled={busy || !online || metaState === "loading"}
            data-lesson-download-button
            data-size-state={metaState}
          >
            {busy
              ? total > 0
                ? `Saving audio ${Math.min(done + 1, total)} of ${total}…`
                : "Saving lesson…"
              : metaState === "loading"
                ? "Checking the size…"
                : `Save lesson for offline${size ? ` · ${size}` : ""}`}
          </button>
          {busy && total > 0 && (
            <progress
              value={done}
              max={total}
              aria-label={`Saved ${done} of ${total} audio frames`}
              style={{ width: "100%", marginTop: 8 }}
            />
          )}
          {!online && (
            <p className="small muted" style={{ margin: "8px 0 0" }} role="status">
              Connect once to save this lesson. Lessons already on this phone still open.
            </p>
          )}
          {online && (
            <p className="small muted" style={{ margin: "8px 0 0" }}>
              Saves the sounds, pictures, text and check on this phone. About {/* measured, not guessed */}
              {size || "one lesson"}; it stays until you delete it.
            </p>
          )}
        </>
      )}
      {message && <p className="small" role="status" style={{ margin: "8px 0 0" }}>{message}</p>}
      {error && <p className="small" role="alert" style={{ margin: "8px 0 0", color: "var(--margin-red)" }}>{error}</p>}
    </section>
  );
}
