import type { MetadataRoute } from "next";
import { CONCEPTS } from "@/lib/genome";
import { AUTHORED_LESSONS } from "@/lib/lessons/authored";
import { PUBLIC_LESSON_IDS } from "@/lib/public-lessons";
import { siteOrigin } from "@/lib/server/seo";

/**
 * sitemap.xml — every public page, generated from the same genome the app
 * teaches from.
 *
 * WHY THE PUBLIC TRY PAGES ARE THE POINT. A learner does not search for
 * "OpenMind"; they search for "how to complete the square" or "what is a mole in
 * chemistry". The gated `/learn/...` routes redirect an anonymous visitor to
 * /curriculum, so listing them would advertise redirects. The anonymous
 * `/try/<concept>` page is the public door to the same concept: it serves a live
 * question, needs no account, and links into the lesson. The list is derived
 * from `CONCEPTS` rather than typed, so a concept added tomorrow is in tomorrow's
 * sitemap and a removed one cannot linger as a 404.
 *
 * The private and review surfaces are absent on purpose — a sitemap that
 * advertises a dashboard, a paper or a teacher review queue invites a crawler
 * to index a redirect or a page that says `noindex`.
 *
 * The index-level routes must be real. This list previously advertised `/try`,
 * `/teach` and `/tutor`, none of which has an index page, so three of its first
 * sixteen URLs were 404s. The concept-level doors that do exist are listed
 * below instead.
 */
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/solve", priority: 0.9 },
  { path: "/concepts", priority: 0.9 },
  { path: "/start", priority: 0.9 },
  { path: "/curriculum", priority: 0.8 },
  { path: "/subjects", priority: 0.8 },
  { path: "/about", priority: 0.8 },
  { path: "/help", priority: 0.7 },
  { path: "/print", priority: 0.7 },
  { path: "/teacher", priority: 0.7 },
  { path: "/genome", priority: 0.6 },
  { path: "/offline", priority: 0.5 },
  { path: "/access", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteOrigin();
  const now = new Date();

  const pages: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.priority >= 0.8 ? "weekly" : "monthly",
    priority: r.priority,
  }));

  for (const concept of CONCEPTS) {
    pages.push({
      url: `${base}/try/${concept.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  /** THE AUTHORED TEACHING, which used to be listed nowhere at all.
   *
   *  `/learn/...` is `noindex`, so before `/concepts` the only per-concept page
   *  a crawler could read was the challenge — a live question with one sentence
   *  of context. These are the pages that answer a search like "how to complete
   *  the square" rather than "give me a quiz". Only concepts with a complete
   *  authored lesson are listed; `PUBLIC_LESSON_IDS` owns that line (see
   *  lib/public-lessons.ts). */
  for (const id of PUBLIC_LESSON_IDS) {
    pages.push({
      url: `${base}/concepts/${id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  /** THE PRINTABLE WORKSHEETS, which were also missing.
   *
   *  Every authored lesson has a public pupil worksheet at
   *  `/print/<subject>/<concept>`, generated from the same lesson the app
   *  teaches and free of answers. That is exactly the page a teacher searches
   *  for, and it is the strongest content on the site: it was linked from
   *  `/print` and advertised to no crawler. The teacher KEY is deliberately
   *  absent — it is a different route, behind a teacher account. */
  for (const subject of [...new Set(AUTHORED_LESSONS.map((lesson) => lesson.subject))].sort()) {
    pages.push({
      url: `${base}/print/${subject}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
    pages.push({
      url: `${base}/print/${subject}/all`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }
  for (const lesson of AUTHORED_LESSONS) {
    pages.push({
      url: `${base}/print/${lesson.subject}/${lesson.conceptId}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return pages;
}
