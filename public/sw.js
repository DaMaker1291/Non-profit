// OpenMind offline shell — the low-bandwidth story.
// Strategy: network-first with cache fallback for visited pages and their
// assets — never stale while online, still readable when the connection drops.
// API routes are NEVER cached: grading and diagnostics are live-only, and a
// cached answer would be a lie.
//
// PRIVATE AND ANSWER-BEARING PAGES ARE NEVER CACHED EITHER. A shared school
// computer must not serve the previous teacher's answer key, the presenter's
// teacher notes, or a learner's progress page from disk after a handover. The
// cache is per browser profile, not per person, so the only safe rule is not to
// store those responses at all. Public worksheets and the offline study pack
// remain cacheable.
// When nothing is cached (first visit, then offline), navigations fall back
// to the cached /offline plan — never a bare network error, never a throw.
const CACHE = "openmind-v6";
const FALLBACKS = ["/offline", "/offline/study", "/", "/method"];
/** Public authored pages the learner may explicitly save, with their chunks. */
const SAVEABLE_PAGES = ["/method"];

/** Paths whose response may contain answers, a roster or a learner's record. */
const PRIVATE = [
  /^\/print\/[^/]+\/[^/]+\/key(?:\/|$)/,
  /^\/teach(?:\/|$)/,
  /^\/teacher(?:\/|$)/,
  /^\/learn(?:\/|$)/,
  /^\/diagnostic(?:\/|$)/,
  /^\/account(?:\/|$)/,
  /^\/classroom(?:\/|$)/,
  /^\/mind(?:\/|$)/,
  /^\/progress(?:\/|$)/,
  /^\/dashboard(?:\/|$)/,
  /^\/papers(?:\/|$)/,
  /^\/assessment(?:\/|$)/,
  /^\/kiosk(?:\/|$)/,
  /^\/onboarding(?:\/|$)/,
];

/** THE AUDIO-FIRST LESSON PAGES ARE THE ONE /learn SET THAT MUST SURVIVE
 *  OFFLINE. They are public authored teaching, rendered as audio-first frames;
 *  the marked practice and the learner's record are fetched from /api/*, which
 *  is never cached. Their audio files are checked into public/ and cached
 *  below, so a phone that has opened a lesson once can hear it with no network. */
const OFFLINE_LESSON = /^\/learn\/(?:maths|chemistry|physics|biology|computing)(?:\/|$)/;

function isPrivate(pathname) {
  if (OFFLINE_LESSON.test(pathname)) return false;
  return PRIVATE.some((re) => re.test(pathname));
}

function mayStore(response) {
  if (!response.ok) return false;
  const control = (response.headers.get("cache-control") || "").toLowerCase();
  return !control.includes("no-store") && !control.includes("private");
}

/**
 * CACHE A PAGE *AND THE FILES IT NEEDS TO RENDER*.
 *
 * Caching `/offline` as HTML alone is not an offline app: the page's JavaScript
 * chunks are separate requests, and on a first visit the worker is not yet
 * controlling the page, so those requests never pass through the fetch handler.
 * A learner who saves a pack, closes the browser and comes back with no signal
 * would get the cached shell and a blank screen. The one-tap save asks this
 * worker to warm the same three fallbacks it serves, and this reads each page's
 * own script and stylesheet URLs so the shell is complete.
 *
 * Only same-origin `/_next/static/` files are fetched. No API response, no
 * learner record and no page behind a private route is cached here; those
 * rules are unchanged.
 */
/** Store a complete response only. A 206, an opaque reply or a failed put
 *  must never turn the good network response into an error for the learner. */
async function cacheQuietly(cache, request, res) {
  if (res.status !== 200 || !mayStore(res)) return;
  try { await cache.put(request, res.clone()); } catch { /* uncacheable */ }
}

async function warmPage(cache, path) {
  try {
    const res = await fetch(path, { cache: "reload" });
    if (!res.ok) return;
    const html = await res.clone().text();
    await cache.put(path, res);
    const assets = new Set();
    for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      const raw = match[1];
      if (!raw.startsWith("/_next/static/")) continue;
      try {
        const url = new URL(raw, self.location.origin);
        if (url.origin === self.location.origin) assets.add(url.href);
      } catch { /* a malformed attribute is not a reason to fail the shell */ }
    }
    await Promise.all([...assets].map(async (url) => {
      try {
        const asset = await fetch(url, { cache: "reload" });
        if (asset.ok && mayStore(asset)) await cache.put(url, asset.clone());
      } catch { /* one missing chunk must not stop the rest */ }
    }));
  } catch { /* first install may be offline; the next run fills it in */ }
}

async function warmShell() {
  const cache = await caches.open(CACHE);
  for (const path of FALLBACKS) await warmPage(cache, path);
}

self.addEventListener("message", (event) => {
  if (event.data?.type === "cache-shell") {
    event.waitUntil(warmShell());
    return;
  }
  // The five-stage route is public authored study content, not a learner record.
  // Save its HTML and every same-origin static chunk so a reload works with no
  // signal. No API response and no private route can be named here.
  if (event.data?.type === "cache-page" && SAVEABLE_PAGES.includes(event.data.path)) {
    const reply = event.ports?.[0];
    event.waitUntil(
      (async () => {
        try {
          const cache = await caches.open(CACHE);
          await warmPage(cache, event.data.path);
          reply?.postMessage({ ok: true });
        } catch {
          reply?.postMessage({ ok: false });
        }
      })(),
    );
  }
});

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      for (const p of FALLBACKS) {
        try {
          const res = await fetch(p);
          if (res.ok) await cache.put(p, res.clone());
        } catch { /* first install may be offline; fallbacks fill in later */ }
      }
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return; // grading is live-only, always
  if (isPrivate(url.pathname)) return; // answer keys, rosters and learner records

  // BUILT ASSETS ARE CONTENT-HASHED, SO A CACHE HIT CAN NEVER BE STALE.
  //
  // Everything below is network-first, which is right for a PAGE: a lesson may
  // have been corrected since the last visit. It is wrong for `/_next/static/`,
  // where the filename changes whenever the bytes do. On a metered 2G link the
  // difference is not subtle — network-first made a returning learner wait for a
  // round trip before every chunk was reused, on a connection where that wait is
  // the dominant cost and the bytes are already on the device. Cache-first here
  // removes that wait; a deploy publishes new hashes, so correctness is carried
  // by the filename rather than by the fetch.
  // LESSON AUDIO IS CONTENT-ADDRESSED BY ITS OWN NAME and checked in, so a hit
  // is never stale. Cache-first is what makes the second listen cost no data.
  if (/^\/audio\/(?:maths|chemistry|physics|biology|computing)\//.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        // A media element asks for a byte RANGE, and a 206 cannot be stored in
        // the Cache API. Caching it threw, the catch below answered 504, and a
        // second visit to a lesson could not play its own audio. The key is the
        // path, and the file is fetched whole so the stored copy is usable.
        const cacheKey = url.origin + url.pathname;
        const hit = await cache.match(cacheKey);
        if (hit) return hit;
        try {
          const res = await fetch(cacheKey, { cache: "reload" });
          await cacheQuietly(cache, cacheKey, res);
          return res;
        } catch {
          return new Response("", { status: 504, statusText: "lesson audio unavailable offline" });
        }
      })(),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(event.request);
        if (hit) return hit;
        try {
          const res = await fetch(event.request);
          await cacheQuietly(cache, event.request, res);
          return res;
        } catch {
          return new Response("", { status: 504, statusText: "asset unavailable offline" });
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(event.request);
        if (mayStore(res)) cache.put(event.request, res.clone());
        return res;
      } catch {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        // THE OFFLINE LESSON IS ONE ROUTE, NOT ONE QUERY STRING. A downloaded
        // lesson may be opened at `?concept=<id>` without that exact document
        // ever having been fetched (the download changed the address with
        // replaceState). The shell is public and cached; serve it and let the
        // page read the query and the learner's local pack. Falling through to
        // `/offline` would leave the lesson for the plan page.
        if (url.pathname === "/offline/study") {
          const shell = await cache.match("/offline/study");
          if (shell) return shell;
        }
        // "You're offline. That's okay." — land on the offline plan, which
        // renders from the last downloaded snapshot with no connection.
        for (const p of FALLBACKS) {
          const fb = await cache.match(p);
          if (fb) return fb;
        }
        return new Response("You're offline. That's okay — reconnect and keep learning.", {
          status: 503,
          headers: { "Content-Type": "text/plain" },
        });
      }
    })(),
  );
});
