"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE ONE GUARD (P0). Mounted once in the app shell, wrapping every page, so no
// page has to decide whether it is allowed to exist. The decision itself is
// pure and lives in `lib/app-state.ts#resolveRoute`; this component only acts
// on it.
//
// Three outcomes, and each one is visible rather than silent:
//   allow    → render the page
//   boot     → the session probe has not answered yet, so NOTHING is concluded
//              (this is the state that used to look like "signed out")
//   redirect → the learner is not where they can be yet, and their destination
//              is remembered (`?return=`) so they come back to what they asked
//              for instead of being dumped somewhere sensible
// ─────────────────────────────────────────────────────────────────────────────

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { useI18n, useRouteAccess } from "@/lib/client";

export function RouteGuard({ children }: { children: ReactNode }) {
  const { decision } = useRouteAccess();
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useI18n();
  const to = decision.action === "redirect" ? decision.to : undefined;

  useEffect(() => {
    if (to) router.replace(to);
  }, [to, router]);

  if (decision.action === "allow") return <>{children}</>;

  // A LESSON'S FIRST SOUND DOES NOT WAIT FOR THE SESSION PROBE. Its route layout
  // renders one native audio control on the server; holding that behind the
  // boot screen made a slow phone wait for the whole app before it could hear
  // anything. Only the three-segment lesson path is let through here, and only
  // while booting: the page itself still renders its own loading state, and the
  // guard decides normally the moment the probe answers.
  if (decision.action === "boot" && /^\/learn\/[^/]+\/[^/]+\/?$/.test(pathname)) {
    return <>{children}</>;
  }

  return (
    <main className="container narrow" style={{ paddingTop: 44 }}>
      <p className="eyebrow">
        {t("state.moving")}
      </p>
      <p className="lead">{t(decision.reasonKey)}</p>
      {to ? (
        // For the frame or two the navigation takes — and for anyone whose
        // browser blocks it — the move must still be actionable by hand.
        <Link href={to} className="btn">
          {t("common.next")} →
        </Link>
      ) : (
        <p className="small muted">{t("state.bootNote")}</p>
      )}
    </main>
  );
}
