"use client";

// The public lesson header must not tell a signed-in learner to create the
// account they already have. The profile context also knows a lazy anonymous
// profile created by a previous marked answer, which is a guest, not an account.
import Link from "next/link";
import { useAccount, useProfile } from "@/lib/client";
import { courseIsReady } from "@/lib/app-state";

export default function PublicLessonAccountCta() {
  const { state, loading } = useProfile();
  const { session, ready: accountReady } = useAccount();
  if (loading || !accountReady) return null;
  // A NAMED DEVICE PROFILE IS STILL A GUEST. Only the session's account makes
  // the saved-record link honest; the handle cannot (a guest who chose a name
  // and a course kept the name, not an account).
  const isAccount = Boolean(session.account);
  if (!isAccount) {
    return (
      <Link className="btn ghost small" href="/onboarding">
        Save marked work in an account
      </Link>
    );
  }
  // An enrolment without a course still cannot open /progress; send it to the
  // screen that can finish the course rather than promising a record.
  const ready = courseIsReady(state);
  return (
    <Link
      className="btn ghost small"
      href={ready ? "/progress" : "/curriculum?return=/progress"}
    >
      {ready ? "See your saved record" : "Choose a course to see your record"}
    </Link>
  );
}
