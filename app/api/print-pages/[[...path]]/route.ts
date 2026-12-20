import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { accountFromRequest } from "@/lib/server/auth";
import { isTeachingRole } from "@/lib/server/authority";
import {
  buildAnswerKeyHtml,
  buildAuthRequiredHtml,
  buildPrintAllHtml,
  buildPrintIndexHtml,
  buildPrintNotFoundHtml,
  buildPrintSubjectHtml,
  buildTeacherGuideHtml,
} from "@/lib/print-pages";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PUBLIC_CACHE = "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
const PRIVATE_CACHE = "private, no-store";

function html(body: string, status = 200, cacheControl = PUBLIC_CACHE): Response {
  return new Response(body, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": cacheControl,
    },
  });
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ path?: string[] }> },
): Promise<Response> {
  const { path = [] } = await params;
  const url = new URL(req.url);

  if (path.length === 0) {
    return html(buildPrintIndexHtml());
  }

  if (path.length === 1) {
    const page = buildPrintSubjectHtml(path[0]);
    return page ? html(page) : html(buildPrintNotFoundHtml(), 404, PRIVATE_CACHE);
  }

  if (path.length === 2 && path[1] === "all") {
    const page = buildPrintAllHtml(path[0]);
    return page ? html(page) : html(buildPrintNotFoundHtml(), 404, PRIVATE_CACHE);
  }

  if (path.length === 3 && (path[2] === "guide" || path[2] === "key")) {
    const [subject, concept, kind] = path;
    const lesson = authoredLessonFor(concept);
    const meta = getConcept(concept);
    if (!lesson || lesson.subject !== subject) {
      return html(buildPrintNotFoundHtml(), 404, PRIVATE_CACHE);
    }

    const account = await accountFromRequest(req);
    if (!account || !isTeachingRole(account.role)) {
      return html(buildAuthRequiredHtml(kind), 200, PRIVATE_CACHE);
    }

    const title = meta?.title ?? concept;
    const page =
      kind === "guide"
        ? buildTeacherGuideHtml({
            lesson,
            title,
            subject,
            concept,
            context: url.searchParams.get("context") ?? undefined,
          })
        : buildAnswerKeyHtml({ lesson, title, subject, concept });
    return html(page, 200, PRIVATE_CACHE);
  }

  return html(buildPrintNotFoundHtml(), 404, PRIVATE_CACHE);
}
