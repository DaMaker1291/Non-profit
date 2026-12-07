"use client";

// The biggest button on /start used to be the first lesson, always. A returning
// learner who had already passed it was sent backwards while the list below
// correctly marked the next step. This reads the same readiness record the list
// and the lesson page use, so the primary action and the route agree.
import Link from "next/link";
import {
  publicRouteState,
  type PublicAssessmentRef,
} from "@/lib/public-progress";
import usePublicProgress from "@/components/use-public-progress";

type Step = { conceptId: string; title: string; assessmentItems: PublicAssessmentRef[] };

export default function StartRouteCta({ steps }: { steps: Step[] }) {
  const state = usePublicProgress();

  if (!state) {
    return <Link className="btn" href="#the-route">Open the route →</Link>;
  }
  const route = publicRouteState(state.progress, steps);
  const first = steps[0] ?? null;
  const target = route?.next ?? first;
  if (!target) return null;
  const done = route.done;
  const visited = Boolean(state.progress.lessons[target.conceptId]?.visitedAt);
  const label = done === 0
    ? `Start with ${target.title}`
    : route.next
      ? visited ? `Continue with ${target.title}` : `Next: ${target.title}`
      : "Review the route";

  return (
    <Link className="btn" href={`/concepts/${target.conceptId}`}>
      {label} →
    </Link>
  );
}
