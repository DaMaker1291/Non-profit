/* THE SCHOOL SERVICE WORKER.

   One worker owns /school/. It caches the home shell, the lesson index, and
   every lesson listed in that index. The lesson's own `renderer.assets` says
   which files it needs, so adding a lesson is a data file plus one index line.

   Cache-first is right for a classroom with no signal. A new version installs
   in the background and WAITS: it does not call skipWaiting, so a learner who
   is halfway through a lesson keeps the old copy. The next time the app opens,
   the new worker activates, deletes the old cache and serves the new copy.

   The first install is the exception: there is no old worker to protect, so it
   activates at once. That is also the migration path from the old per-lesson
   worker, which the lesson page unregisters. */
const VERSION = "v2";
const CACHE = "openmind-school-" + VERSION;
const ROOT = self.registration.scope;
const INDEX_URL = new URL("./lessons.json", ROOT).href;
const SHELL = [
  "./",
  "./index.html",
  "./school.css",
  "./school.js",
  "./lessons.json",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./lesson.css",
  "./lesson.js",
  "./school-teacher.js",
  "./school-class.js",
  "./school-review.js",
  "./school-evidence.js",
  "./school-i18n.js",
  "./school-a11y.js",
  "./content/en.js",
  "./content/sw.js",
  "./lesson.html",
  "./placement.html",
  "./placement.js",
  "./review.html",
  "./review.js",
  "./teacher/",
  "./teacher/teacher.css",
  "./teacher/teacher.js",
  "./teacher/teacher-data.js",
  "./teacher/answer-key.html",
  "./teacher/answer-key.js",
  "./teacher/progress.html",
  "./teacher/progress.js",
  "./sw.js"
];

/* THE TEST AND REPORT ARE SAVED ON REQUEST, NOT ON INSTALL.

   "Save all lessons" is the documented offline step, and the learner is told
   the test and teacher pages work after it. The install shell above is kept
   small on purpose: the first visit has a 15 KiB gzip growth cap. These six
   files add about 12.5 KiB gzip, so they are fetched only when the learner
   presses Save all lessons — a deliberate action, not the first paint. */
const OFFLINE_EXTRAS = [
  "./evidence/test.html",
  "./evidence/test.js",
  "./evidence/tests.js",
  "./evidence/evidence.css",
  "./evidence/report.html",
  "./evidence/report.js"
];

/* A REDIRECTED RESPONSE CANNOT BE RETURNED TO A NAVIGATION.

   On a host that redirects `/school/` to `/school` and then to
   `/school/index.html` (Vercel does), `cache.addAll` follows both hops and
   stores the final page under the requested `/school/` key. The stored
   response still carries `redirected: true`, and Chrome refuses to render a
   redirected response that a worker hands to a top-level navigation — the
   page fails with ERR_FAILED, even with the network up. The same happens to
   a fetched response that followed the redirect. Rebuilding the response
   from its body clears that flag while keeping the status and headers, so
   the cached page can be served at the URL the learner opened. */
async function plain(response) {
  if (!response || !response.redirected) return response;
  if (response.status < 200 || response.status > 599) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("HTTP " + response.status + " for " + url);
  return response.json();
}

async function allAssets() {
  const index = await fetchJson(INDEX_URL);
  const urls = new Set(SHELL.map((file) => new URL(file, ROOT).href));
  for (const lesson of index.lessons || []) {
    const pageUrl = new URL(lesson.href, ROOT);
    const dataUrl = new URL(lesson.data || "lesson.json", pageUrl);
    const base = new URL(".", dataUrl);
    const data = await fetchJson(dataUrl);
    urls.add(pageUrl.href);
    urls.add(dataUrl.href);
    for (const asset of (data.renderer && data.renderer.assets) || []) {
      urls.add(new URL(asset, base).href);
    }
  }
  return Array.from(urls);
}

async function cacheAll() {
  const urls = await allAssets();
  const cache = await caches.open(CACHE);
  await cache.addAll(urls);
  return urls.length;
}

async function cacheExtras() {
  const cache = await caches.open(CACHE);
  const urls = OFFLINE_EXTRAS.map((file) => new URL(file, ROOT).href);
  let count = 0;
  for (const url of urls) {
    if (await cache.match(url)) { count += 1; continue; }
    const response = await fetch(url, { cache: "no-store" });
    if (!response || !response.ok) throw new Error("HTTP " + (response ? response.status : "no response") + " for " + url);
    await cache.put(url, await plain(response));
    count += 1;
  }
  return count;
}

// A new lesson is a data file and one index line. When the index changes, this
// caches the new lesson in the background without waiting for a new worker
// version. Shell code changes still need a VERSION bump.
async function cacheNewLessons(cache, response) {
  let index;
  try { index = await response.json(); } catch (error) { return; }
  for (const lesson of index.lessons || []) {
    try {
      const pageUrl = new URL(lesson.href, ROOT);
      const dataUrl = new URL(lesson.data || "lesson.json", pageUrl);
      if (await cache.match(dataUrl.href)) continue;
      const dataResponse = await fetch(dataUrl.href, { cache: "no-store" });
      if (!dataResponse.ok) continue;
      const data = await dataResponse.clone().json();
      await cache.put(dataUrl.href, dataResponse.clone());
      const base = new URL(".", dataUrl);
      const urls = [pageUrl.href, ...((data.renderer && data.renderer.assets) || []).map((asset) => new URL(asset, base).href)];
      for (const url of urls) {
        if (await cache.match(url)) continue;
        const assetResponse = await fetch(url, { cache: "no-store" });
        if (assetResponse.ok) await cache.put(url, assetResponse);
      }
    } catch (error) {
      /* One new lesson must not break the home page. */
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const firstInstall = !self.registration.active;
    await cacheAll();
    if (firstInstall) await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.indexOf("openmind-school-") === 0 && key !== CACHE)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/api/") === 0) return;
  // AN EXTENSIONLESS URL WITHOUT ITS SLASH IS THE SERVER'S TO REDIRECT. If the
  // worker answered `/school` or `/school/teacher`, the document URL would stay
  // slashless while the page's relative links resolved one level too high. Let
  // those two navigations reach the network, where the host redirects to the
  // real page; every link in the app uses the trailing-slash form, which the
  // worker below serves from the cache.
  if (request.mode === "navigate" && !url.pathname.endsWith("/") && !/\.[^/]+$/.test(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // The index is the one file that must notice a new lesson. Try the network
    // first, then fall back to the saved index when offline.
    if (url.pathname === new URL(INDEX_URL).pathname) {
      try {
        const fresh = await fetch(request, { cache: "no-store" });
        if (fresh && fresh.ok) {
          cache.put(INDEX_URL, fresh.clone()).catch(() => {});
          event.waitUntil(cacheNewLessons(cache, fresh.clone()));
          return fresh;
        }
      } catch (error) {
        /* offline: use the saved index below */
      }
      const saved = await plain(await cache.match(INDEX_URL));
      if (saved) return saved;
    }
    const hit = await plain(await cache.match(request));
    if (hit) return hit;
    // A lesson opened with ?repair=... or ?return=... is the same shell page.
    // The query is read by the page, not sent to a server, so fall back to the
    // saved page without the query. This is what makes a repair link open cold
    // and offline.
    const clean = new URL(request.url);
    clean.search = "";
    const cleanHit = await plain(await cache.match(clean.href));
    if (cleanHit) return cleanHit;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
      return plain(response);
    } catch (error) {
      if (request.mode === "navigate") {
        const home = await plain(await cache.match(new URL("./index.html", ROOT).href));
        if (home) return home;
      }
      return new Response("", { status: 504, statusText: "Not saved" });
    }
  })());
});

self.addEventListener("message", (event) => {
  if (!event.data || event.data.type !== "CACHE_ALL") return;
  event.waitUntil((async () => {
    const count = await cacheAll();
    const extras = await cacheExtras();
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: "CACHED", ok: true, count: count + extras });
    }
  })().catch(() => {
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: "CACHED", ok: false });
    }
  }));
});
