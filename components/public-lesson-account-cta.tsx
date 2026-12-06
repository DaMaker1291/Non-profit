"use client";

// The public lesson header must not tell a signed-in learner to create the
// account they already have. The profile context also knows a lazy anonymous
// profile created by a previous marked answer, which is a guest, not an account.
import Link from "next/link";
import { useProfile } from "@/lib/client";

export default function PublicLessonAccountCta() {
  const { state, loading } = useProfile();
  if (loading) return null;
  const profile = state?.profile;
  const isAccount = Boolean(profile?.id) && profile?.handle !== "anon";
  if (!isAccount) {
    return (
      <Link className="btn ghost small" href="/onboarding">
        Save marked work in an account
      </Link>
    );
  }
  const ready = typeof profile?.onboardedAt === "number";
  return (
    <Link
      className="btn ghost small"
      href={ready ? "/progress" : "/onboarding?return=/progress"}
    >
      {ready ? "See your saved record" : "Finish setting up your record"}
    </Link>
  );
}
