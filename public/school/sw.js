/* THE SCHOOL SERVICE WORKER.

   One worker owns /school/. The first visit caches the HOME SHELL and nothing
   else: the home page, its stylesheet and stores, the index, the icon and the
   UI words. A lesson is cached when it is OPENED, and the pages a teacher
   reaches are cached when a teacher opens them. `Save all lessons` is the
   deliberate offline step and caches every page and every lesson at once.

   Why the split: a phone in a village paid for both lessons twice before
   opening either — once in the lesson files, once in the English language
   pack — on the first page load. The home shell is about 34 KiB gzip; the
   lessons are paid for one at a time, by the learner who opens them.

   Cache-first is right for a classroom with no signal. A new version installs
   in the background and WAITS: it does not call skipWaiting, so a learner who
   is halfway through a lesson keeps the old copy. The next time the app opens,
   the new worker activates, deletes the old cache and serves the new copy.

   The first install is the exception: there is no old worker to protect, so it
   activates at once. That is also the migration path from the old per-lesson
   worker, which the lesson page unregisters. */
const VERSION = "v3";
const CACHE = "openmind-school-" + VERSION;
const ROOT = self.registration.scope;
const INDEX_URL = new URL("./lessons.json", ROOT).href;
/* THE FIRST VISIT. Everything the home page loads, plus every page the home
   links to, so a link on the first screen works with no signal. It carries no
   lesson page, no lesson data, no evidence page and no 512 px icon (the
   browser asks for that only when a learner installs the app). */
const SHELL = [
  "./",
  "./index.html",
  "./school.css",
  "./lesson.css",
  "./school.js",
  "./lessons.json",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./content/en.js",
  "./school-i18n.js",
  "./school-teacher.js",
  "./school-class.js",
  "./school-review.js",
  "./start.html",
  "./placement.html",
  "./placement.js",
  "./review.html",
  "./review.js",
  "./sw.js"
];

/* THE PAGES A LEARNER OR A TEACHER OPEN.

   Each is fetched and cached the first time it is opened, because the fetch
   handler below caches every same-origin GET it serves. They are not on the
   first visit: a learner who never opens the teacher page does not pay for it,
   and a learner who never opens a second lesson does not pay for it either. */
const PAGES = [
  "./lesson.html",
  "./lesson.js",
  "./school-a11y.js",
  "./school-evidence.js",
  "./content/sw.js",
  // The teacher page carries the answer key for both lessons, which is lesson
  // content: it is cached when a teacher opens it, not on a learner's first
  // visit. The home's Teacher tools link is the one link that needs a signal
  // once; after that it works offline.
  "./teacher/",
  "./teacher/teacher.css",
  "./teacher/teacher.js",
  "./teacher/teacher-data.js",
  "./teacher/answer-key.html",
  "./teacher/answer-key.js",
  "./teacher/progress.html",
  "./teacher/progress.js"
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

/* READ EACH LESSON ONCE, AND KEEP WHAT WAS READ.

   `Save all lessons` used to fetch every lesson file twice: once to read
   `renderer.assets`, then again because the URL list it returned was fetched
   by `cache.addAll`. On a slow link that doubled the two biggest files in the
   pack (measured: 59.7 KiB and 39.2 KiB each fetched twice). The data is
   stored while it is parsed, and `cacheAll` skips anything already stored. */
async function allAssets() {
  const index = await fetchJson(INDEX_URL);
  const cache = await caches.open(CACHE);
  const urls = new Set(SHELL.concat(PAGES).map((file) => new URL(file, ROOT).href));
  for (const lesson of index.lessons || []) {
    const pageUrl = new URL(lesson.href, ROOT);
    const dataUrl = new URL(lesson.data || "lesson.json", pageUrl);
    const base = new URL(".", dataUrl);
    urls.add(pageUrl.href);
    urls.add(dataUrl.href);
    // The lesson's own directory serves the direct page. Derived from the data
    // path, so the worker still names no lesson: a new lesson is one index line.
    urls.add(base.href);
    try {
      const response = await fetch(dataUrl.href, { cache: "no-store" });
      if (response && response.ok) {
        await cache.put(dataUrl.href, await plain(response.clone()));
        const data = await response.json();
        for (const asset of (data.renderer && data.renderer.assets) || []) {
          urls.add(new URL(asset, base).href);
        }
      }
    } catch (error) {
      /* A lesson that cannot be read must not stop the rest. */
    }
  }
  return Array.from(urls);
}

async function cacheShell() {
  const cache = await caches.open(CACHE);
  await cache.addAll(SHELL.map((file) => new URL(file, ROOT).href));
  return SHELL.length;
}

async function cacheAll() {
  const urls = await allAssets();
  const cache = await caches.open(CACHE);
  let count = 0;
  for (const url of urls) {
    // Anything already stored is not downloaded again: the lesson files were
    // fetched once by allAssets above, and the shell by the install step.
    if (await cache.match(url)) { count += 1; continue; }
    const response = await fetch(url, { cache: "no-store" });
    if (!response || !response.ok) throw new Error("HTTP " + (response ? response.status : "no response") + " for " + url);
    await cache.put(url, await plain(response));
    count += 1;
  }
  return count;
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

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const firstInstall = !self.registration.active;
    // The home shell only. A lesson or a teacher page is cached when it is
    // opened, or when the learner presses Save all lessons.
    await cacheShell();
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
