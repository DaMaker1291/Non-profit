"use client";

// Home is the first page a returning guest sees, so it must recognise the
// device-local reading checkpoint the lesson pages write. It shows nothing for a
// genuinely new visitor: a "continue" card with no history is worse than no card.
import Link from "next/link";
import { clearAllLessonAttempts } from "@/lib/lesson-attempt-cache";
import {
  publicRouteState,
  resetPublicProgress,
  type PublicAssessmentRef,
} from "@/lib/public-progress";
import usePublicProgress from "@/components/use-public-progress";

export default function DeviceResumeLink({ steps }: { steps: { conceptId: string; title: string; assessmentItems: PublicAssessmentRef[] }[] }) {
  const state = usePublicProgress();
  if (!state) return null;
  if (state.status === "corrupt") {
    return (
      <p className="small" role="alert" style={{ margin: "10px 0 0" }}>
        Saved device progress could not be read.{" "}
        <button
          type="button"
          className="btn ghost small"
          onClick={() => {
            resetPublicProgress();
            clearAllLessonAttempts();
            window.location.reload();
          }}
        >
          Reset device progress
        </button>
      </p>
    );
  }
  if (state.status !== "ok") return null;

  const titleOf = (id: string) => steps.find((step) => step.conceptId === id)?.title ?? id;
  const { done, next, last } = publicRouteState(state.progress, steps);
  if (!last && done === 0) return null;

  return (
    <p className="small" data-device-resume="1" style={{ margin: "10px 0 0" }}>
      <span className="muted">On this device:</span>{" "}
      {last ? (
        <Link href={`/concepts/${last}`} style={{ fontWeight: 650 }}>
          Continue {titleOf(last)} →
        </Link>
      ) : null}
      {last && next && next.conceptId !== last ? " · " : null}
      {next && next.conceptId !== last ? (
        <Link href={`/concepts/${next.conceptId}`}>
Next on the route: {next.title} →
        </Link>
      ) : null}
    </p>
  );
}
