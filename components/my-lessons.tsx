"use client";

// ── WHAT IS ON THIS PHONE, IN PLAIN SIZES ───────────────────────────────────
//
// A learner on a shared handset needs to see what they have already spent data
// on, and be able to remove it. The list reads the durable lesson store, not the
// Cache API, so it shows lessons that will still be there after the browser is
// closed. A delete removes the record and its audio in one step.
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { loadLocalProfileId } from "@/lib/client";
import { deleteStoredLesson, listStoredLessons, type StoredLesson } from "@/lib/lesson-store";

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MyLessons({ compact = false }: { compact?: boolean }) {
  const [ready, setReady] = useState(false);
  const [learnerId, setLearnerId] = useState<string | null>(null);
  const [lessons, setLessons] = useState<StoredLesson[]>([]);

  const read = useCallback(async (id: string) => {
    setLessons(await listStoredLessons(id).catch(() => []));
  }, []);

  useEffect(() => {
    const id = loadLocalProfileId();
    setLearnerId(id);
    setReady(true);
    if (id) void read(id);
    const refresh = () => { if (id) void read(id); };
    window.addEventListener("openmind:lesson-saved", refresh);
    return () => window.removeEventListener("openmind:lesson-saved", refresh);
  }, [read]);

  if (!ready) return null;

  const total = lessons.reduce((sum, lesson) => sum + lesson.bytes, 0);

  return (
    <section
      className={compact ? "card soft" : "card soft"}
      data-my-lessons
      aria-labelledby="my-lessons-title"
      style={{ marginBottom: 18 }}
    >
      <p className="eyebrow" style={{ margin: 0 }}>On this phone</p>
      <h2 id="my-lessons-title" style={{ margin: "4px 0 2px", fontSize: 20 }}>My lessons</h2>
      {!learnerId ? (
        <p className="small muted" style={{ margin: 0 }}>
          <Link href="/onboarding">Set up a free profile</Link> to save a lesson for no signal.
        </p>
      ) : lessons.length === 0 ? (
        <p className="small muted" style={{ margin: 0 }}>
          No lessons saved yet. Open a lesson and press <b>Save lesson for offline</b>.
        </p>
      ) : (
        <>
          <p className="small muted" style={{ margin: "0 0 8px" }}>
            {lessons.length} saved lesson{lessons.length === 1 ? "" : "s"}
            {total > 0 ? ` · ${formatBytes(total)}` : ""} · opens with no connection
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
            {lessons.map((lesson) => (
              <li key={lesson.key} data-saved-lesson={lesson.conceptId} style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <Link className="grow small" href={`/offline/study?concept=${encodeURIComponent(lesson.conceptId)}`} style={{ fontWeight: 650 }}>
                  {lesson.title}
                </Link>
                <span className="mono small muted">{formatBytes(lesson.bytes)}</span>
                <button
                  type="button"
                  className="btn ghost small"
                  onClick={() => { if (learnerId) void deleteStoredLesson(learnerId, lesson.conceptId).then(() => { setLessons((was) => was.filter((l) => l.key !== lesson.key)); window.dispatchEvent(new Event("openmind:lesson-saved")); }); }}
                  aria-label={`Delete ${lesson.title} from this phone`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
