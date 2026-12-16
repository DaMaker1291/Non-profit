// SERVER-SIDE FETCH FOR THE PLAIN-HTML LESSON ROUTE.
//
// The lesson page component stays the single source of truth for lesson
// markup and source-based checks. The plain route fetches that server-rendered
// page through the internal `__openmind_raw=1` flag, then strips the client
// framework so the learner only downloads the lesson document and the small
// deferred lesson script.
export async function fetchRawLessonPage(origin: string, id: string, language?: string): Promise<Response> {
  const rawUrl = new URL(`/concepts/${encodeURIComponent(id)}?__openmind_raw=1`, origin);
  if (language === "sw" || language === "fr" || language === "pt" || language === "es" || language === "ar" || language === "hi" || language === "bn" || language === "ha" || language === "am" || language === "id" || language === "vi") rawUrl.searchParams.set("lang", language);
  return fetch(rawUrl, {
    headers: { "x-openmind-plain-lesson": "1" },
    cache: "no-store",
  });
}
