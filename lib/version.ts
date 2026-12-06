// ─────────────────────────────────────────────────────────────────────────────
// WHICH BUILD IS THIS? A pure, one-line answer.
//
// §31 of the deployment brief asks for version visibility: an operator needs to
// know exactly which release a learner was using, and a learner must never be
// shown a build id they have no use for. So the identity is DATA here and the
// surfaces decide whether to display it: the operator's `/api/health` and
// `/api/ready` report it, and nothing child-facing reads this module.
//
// The application version is a constant rather than a JSON import because a
// Next route may be bundled without `resolveJsonModule`; a copy that drifts from
// package.json is caught by the engine gate (`npm run verify` pins the pair).
// ─────────────────────────────────────────────────────────────────────────────

/** The application's own version. Must equal `version` in package.json. */
export const APP_VERSION = "1.0.0";

/**
 * The HOST's own commit stamp, when it declares one.
 *
 * Render sets `RENDER_GIT_COMMIT` ("the commit SHA for a service or deploy"),
 * Vercel sets `VERCEL_GIT_COMMIT_SHA` for the deployment being served, GitHub
 * Actions sets `GITHUB_SHA`. Both name the artefact being served, which
 * is exactly the question this module exists to answer — and the reason to read
 * them is measured rather than imagined: a live deployment answered
 * `/api/health` with `deployment: "local-1.0.0"` while the host itself held the
 * commit in its own environment, so "which release is this learner on?" was
 * unanswerable from outside the host — the one question a release needs to be
 * able to ask. An operator's `OPENMIND_DEPLOYMENT_ID` still wins: it is the
 * release's own name, and a host-stamped SHA is only what the host knows.
 */
const HOST_COMMIT_KEYS = ["RENDER_GIT_COMMIT", "VERCEL_GIT_COMMIT_SHA", "GITHUB_SHA"] as const;

export function hostDeploymentId(env: Record<string, string | undefined> = {}): string {
  for (const key of HOST_COMMIT_KEYS) {
    const value = (env[key] ?? "").trim();
    if (value) return value.slice(0, 64);
  }
  return "";
}

/**
 * The DEPLOYMENT identity: a value an operator sets on every release so a
 * learner's session can be traced to one artefact. It is deliberately separate
 * from APP_VERSION — a hotfix deploy is a new deployment id and the same
 * application version — and it falls back to a local marker so an undeclared
 * build says so instead of inventing a commit hash.
 *
 * Read from, in order: OPENMIND_DEPLOYMENT_ID (server), NEXT_PUBLIC_APP_VERSION
 * (inlined into the client build), the host's own commit stamp, or
 * `local-<APP_VERSION>` when nothing declares one.
 */
export function deploymentId(env: Record<string, string | undefined> = {}): string {
  const explicit = (env.OPENMIND_DEPLOYMENT_ID ?? "").trim();
  if (explicit) return explicit.slice(0, 64);
  const publicVersion = (env.NEXT_PUBLIC_APP_VERSION ?? "").trim();
  if (publicVersion) return publicVersion.slice(0, 64);
  const hosted = hostDeploymentId(env);
  if (hosted) return hosted;
  return `local-${APP_VERSION}`;
}

/** True when the deployment id names a real artefact — an operator's own id, the
 *  client build's version, or the host's commit stamp — rather than the local
 *  fallback. A ready-check reports the difference instead of passing off
 *  `local-…` as a release identifier. */
/**
 * The release identity a monitor reads: the operator's release NAME and the
 * HOST's commit stamp, side by side. They answer different questions and one
 * must not hide the other: `deployment` is the release the operator declared
 * (and can keep through a content-only change), while `commit` is the artefact
 * the host is actually serving. A deployment whose health check reported a
 * declared label that was not the running commit made the release question
 * unanswerable from inside the product.
 */
export function releaseIdentity(env: Record<string, string | undefined> = {}): {
  deployment: string;
  commit: string | null;
} {
  return { deployment: deploymentId(env), commit: hostDeploymentId(env) || null };
}

export function deploymentDeclared(env: Record<string, string | undefined> = {}): boolean {
  return Boolean(
    (env.OPENMIND_DEPLOYMENT_ID ?? env.NEXT_PUBLIC_APP_VERSION ?? "").trim() || hostDeploymentId(env),
  );
}
