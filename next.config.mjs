import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } from "next/constants.js";

/** `1`/`true`/`yes` — the same spelling lib/server/client-address.ts uses for
 *  OPENMIND_TRUSTED_PROXY, so an operator learns one convention, not two. */
const truthy = (value) => /^(1|true|yes)$/i.test((value ?? "").trim());

/**
 * HSTS: THE BASE HEADER IS ON IN PRODUCTION; THE STRONG DIRECTIVES ARE OPT-INS.
 *
 * The first pass sent `max-age=63072000; includeSubDomains; preload` from every
 * production build. That is a promise about a DOMAIN NAME, not about this app:
 * `includeSubDomains` binds every sibling host an operator may run under the
 * same name, and `preload` asks browsers to hard-code that promise — revocation
 * is slow and, for someone serving a school on a shared college domain, not
 * theirs to make. A product deployed to a hundred schools cannot make that
 * decision on their behalf.
 *
 * Those objections are about the STRONG directives, not the base. `max-age` alone
 * names only the host that served it and is ignored over plain HTTP (and for an
 * IP-literal host), so it cannot bind a sibling name or rewrite an origin the
 * operator did not ask about. It used to be opt-in with the rest, which meant a
 * deployment that had HSTS through `vercel.json` silently LOST it when the app
 * took the headers over. A production build now always sends the 180-day base;
 * `OPENMIND_HSTS=0` (or `false`/`no`) turns even that off. `includeSubDomains`
 * and `preload` each still need their own flag, and `preload` implies
 * `includeSubDomains` with the one-year minimum browsers require — because a
 * preload request that silently cannot be granted is a configuration that lies
 * to the operator.
 */
const hstsHeader = (env = process.env) => {
  // Explicitly off, for the operator who cannot use HSTS at all.
  if (/^(0|false|no)$/i.test((env.OPENMIND_HSTS ?? "").trim())) return null;
  const raw = Number(env.OPENMIND_HSTS_MAX_AGE ?? "");
  let maxAge = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 15_552_000;
  const preload = truthy(env.OPENMIND_HSTS_PRELOAD);
  if (preload) maxAge = Math.max(maxAge, 31_536_000);
  const parts = [`max-age=${maxAge}`];
  if (preload || truthy(env.OPENMIND_HSTS_INCLUDE_SUBDOMAINS)) parts.push("includeSubDomains");
  if (preload) parts.push("preload");
  return parts.join("; ");
};

/** @type {(phase: string) => import("next").NextConfig} */
const nextConfig = (phase) => ({
  reactStrictMode: true,
  // ── TWO WRITERS, TWO DIRECTORIES ──────────────────────────────────────────
  // `next dev` and `next build` both rewrite their dist directory. When they
  // share one, starting the dev server DELETES the running production server's
  // bundle out from under it: `next dev` removes BUILD_ID, `standalone/server.js`
  // and the hashed `static/` tree, so the live process keeps answering HTTP 200
  // while every asset it points at is gone. The page renders as bare HTML and
  // nothing in the response says so. That is a real outage this repository
  // shipped, not a hypothetical.
  //
  // So the split is by PHASE, not by a variable someone has to remember to set:
  //   · production (build/start) → `.next`     — what Dockerfile, gates.yml,
  //                                              start-openmind.sh and
  //                                              scripts/production-server.mjs
  //                                              all expect, and the default
  //                                              `next build` still produces;
  //   · development (`next dev`)  → `.next-dev` — the disposable one, so a stray
  //                                              dev server can never touch a
  //                                              servable artefact.
  // Keeping PRODUCTION on `.next` is deliberate: every deployment path already
  // names it, so isolating development costs no deploy-time change. Reversing
  // it (prod → `.next-prod`) would mean editing the Dockerfile, CI, the launcher
  // and the serve gates in lockstep, and missing one ships an unstyled page.
  //
  // NEXT_DIST_DIR still overrides BOTH — `npm run production-check` uses it to
  // build production into its own scratch dir (`.next-prod`) and to start its dev
  // server, so the deploy checklist cannot disturb a running instance.
  distDir: process.env.NEXT_DIST_DIR ?? (phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next"),
  // Emits .next/standalone — a self-contained server.js with only the needed
  // node_modules. This is what makes the Docker image small enough for a
  // school laptop and the deployment a single `docker compose up -d`.
  output: "standalone",

  // ── WHICH HOST MAY LOAD DEV ASSETS ────────────────────────────────────────
  // DEV ONLY, and it became load-bearing in Next 16. A development request
  // whose Host is not declared here is treated as cross-origin and its client
  // chunks are refused, so the page server-renders and NEVER HYDRATES: the
  // Suspense fallback stays on screen for good. Measured after the upgrade —
  // `/onboarding` reached its wizard in 2.4 s over `localhost` and was still
  // reading "Loading…" after 18 s over `127.0.0.1`, with no exception and no
  // failed request to point at (only a refused HMR socket). That matters here
  // because `scripts/ui-walk.mjs` defaults to http://127.0.0.1:4173 and
  // `npm run verify:ui` is a CI gate, so the walk would report a working
  // wizard as broken. Declaring both spellings fixes the cause; pointing one
  // harness at a friendlier hostname would leave the next caller to rediscover
  // it. Production is unaffected — this option is not read by a build.
  allowedDevOrigins: ["localhost", "127.0.0.1", "[::1]"],

  // ── SECURITY HEADERS BELONG TO THE APP, NOT TO ONE HOST ────────────────
  // They existed only in `vercel.json`, so the deployments this project
  // actually recommends — `docker compose up`, `./start-openmind.sh`, Fly —
  // served every page with no `nosniff`, no framing protection and no referrer
  // policy. A security property that depends on which host you picked is not a
  // property of the product. Declared here, Next sends them on every route and
  // every deployment path.
  //
  // The CSP is deliberately the subset that cannot break the app: it says
  // nothing about scripts or styles (Next inlines both, and a wrong
  // `script-src` fails closed into a blank page), and only forbids being framed,
  // plugin content and a `<base>` tag the app did not write. HSTS is sent only
  // by a production build, because a development server is plain HTTP and the
  // header would be meaningless there — browsers ignore it over HTTP, and a
  // school laptop reached by IP should not be told to rewrite its origin.
  async headers() {
    // THE CODE RUNNER IS THE ONE PAGE THE APP FRAMES. The Python sandbox is
    // `public/code-runner.html`, loaded in an iframe by components/code-lab.tsx.
    // The global DENY / frame-ancestors 'none' policy blocked that iframe
    // (measured: net::ERR_BLOCKED_BY_RESPONSE), so every code lab said the
    // runtime had not loaded. The exception is scoped to that one document and
    // is still same-origin: no other site may frame the runner, and every other
    // route keeps DENY. The specific source is listed AFTER the catch-all
    // because Next applies matching header rules in order and the later value
    // for a repeated key wins.
    const common = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "geolocation=(), payment=()" },
    ];
    const denyFraming = [
      { key: "X-Frame-Options", value: "DENY" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
    ];
    // ── THE ONE FRAMED DOCUMENT HAS ITS OWN, NARROWER POLICY ──────────────
    //
    // `frame-ancestors 'self'` is only the framing half. The document itself
    // runs in an opaque origin (the iframe omits allow-same-origin), and this
    // policy keeps its network reach to the pinned Pyodide CDN rather than the
    // application. That means a learner program cannot use `fetch` or
    // `pyodide.http` to read a same-origin API response, even if a future route
    // forgets a capability check. `connect-src` is the load-bearing directive;
    // `script-src` permits the CDN loader and the local runner script only.
    //
    // Inline script is NOT allowed: the runner's message handler lives in
    // public/code-runner.js. `unsafe-eval`/`wasm-unsafe-eval` are required by
    // Pyodide's Python/WASM runtime; they do not grant access to the parent,
    // cookies or storage, because the frame's origin is opaque.
    const codeRunnerCsp = [
      "default-src 'none'",
      "script-src 'self' 'unsafe-eval' 'wasm-unsafe-eval' https://cdn.jsdelivr.net",
      "connect-src https://cdn.jsdelivr.net",
      "worker-src blob:",
      "child-src blob:",
      "style-src 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "media-src 'none'",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
      "frame-ancestors 'self'",
    ].join("; ");
    const allowSameOriginFraming = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: codeRunnerCsp },
      {
        key: "Permissions-Policy",
        value: "accelerometer=(), camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), clipboard-read=(), clipboard-write=()",
      },
    ];
    const production = phase === PHASE_PRODUCTION_BUILD || phase === PHASE_PRODUCTION_SERVER;
    const hsts = production ? hstsHeader() : null;
    const withHsts = (headers) => (hsts ? [...headers, { key: "Strict-Transport-Security", value: hsts }] : headers);
    return [
      { source: "/:path*", headers: withHsts([...common, ...denyFraming]) },
      { source: "/code-runner.html", headers: withHsts([...common, ...allowSameOriginFraming]) },
    ];
  },
});

export default nextConfig;
