"use client";

// The public lesson header must not tell a signed-in learner to create the
// account they already have. The profile context also knows a lazy anonymous
// profile created by a previous marked answer, which is a guest, not an account.
import Link from "next/link";
import { useAccount, useProfile } from "@/lib/client";
import { publicRecordAction, publicViewerKind } from "@/lib/app-state";

export default function PublicLessonAccountCta() {
  const { state: viewer, loading } = useProfile();
  const { session, ready: accountReady } = useAccount();
  // A NAMED DEVICE PROFILE IS STILL A GUEST, and a teacher without a course can
  // already open /progress. One predicate owns that distinction; this surface
  // only chooses the sentence and the route.
  const kind = publicViewerKind({ accountReady, account: session.account, profile: viewer, profileLoading: loading });
  const action = publicRecordAction(kind);
  // Checking has no action yet; every settled state uses the one table that
  // owns both the route and the words.
  if (!action) return null;
  return (
    <Link className="btn ghost small" href={action.href}>
      {action.ctaLabel}
    </Link>
  );
}
