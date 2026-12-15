import { NextResponse, type NextRequest } from "next/server";

// THE PLAIN-HTML LESSON ROUTE.
//
// Public lesson URLs keep their shape (/concepts/<id>, metadata, sitemap).
// The learner receives the same server-rendered lesson HTML with the client
// framework stripped, served by app/lesson-html/[concept]/route.ts.
//
// The internal `__openmind_raw=1` fetch goes THROUGH to the original Next page
// so that page remains the single source of truth for the lesson markup and
// source-based checks keep checking the real page component.
export function proxy(req: NextRequest) {
  if (req.nextUrl.searchParams.has("__openmind_raw")) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = `/lesson-html${url.pathname.slice("/concepts".length)}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/concepts/:concept"],
};
