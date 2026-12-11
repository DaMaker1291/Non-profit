/* The fractions lesson's own service worker.

   It is scoped to /school/fractions/ on purpose. It caches only the files this
   lesson needs, so a school phone does not download the whole application to
   read one lesson. The page, its data, the shared renderer and the stylesheet
   are all local. There is no API and no account.

   Cache-first is right here: a lesson is a fixed set of files with a version in
   the data. A new version changes the cache name below; the old cache is
   removed on activate. */
const CACHE = "openmind-school-fractions-v1";
const ASSETS = ["./", "./index.html", "./lesson.json", "../lesson.css", "../lesson.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.indexOf("openmind-school-fractions-") === 0 && key !== CACHE)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/api/") === 0) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      }).catch(() => {
        if (event.request.mode === "navigate") {
          return caches.match("./index.html");
        }
        return new Response("", { status: 504, statusText: "lesson file not saved" });
      });
    })
  );
});
