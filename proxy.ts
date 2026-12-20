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
//
// THE PLAIN-HTML WORKSHEET ROUTE. The pupil worksheet at
// /print/<subject>/<concept> is a printable document, not an app screen. It is
// served as one self-contained HTML document from the same worksheet component
// by app/api/print-sheet/[subject]/[concept]/route.ts, so a 2G learner does not
// download the app shell or React runtime.
//
// The print index, subject index, subject pack, teacher guide and answer key
// are also plain HTML documents, served by app/api/print-pages/[[...path]].
// `/print/right-level` and its key keep the normal app route.
export function proxy(req: NextRequest) {
  if (req.nextUrl.searchParams.has("__openmind_raw")) {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  if (url.pathname === "/print" || url.pathname.startsWith("/print/")) {
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts[1] === "right-level") {
      return NextResponse.next();
    }
    if (parts.length === 3 && parts[2] !== "all") {
      url.pathname = `/api/print-sheet/${parts[1]}/${parts[2]}`;
      return NextResponse.rewrite(url);
    }
    if (parts.length === 1 || parts.length === 2 || (parts.length === 3 && parts[2] === "all")) {
      url.pathname = `/api/print-pages${parts.length > 1 ? `/${parts.slice(1).join("/")}` : ""}`;
      return NextResponse.rewrite(url);
    }
    if (parts.length === 4 && (parts[3] === "guide" || parts[3] === "key")) {
      url.pathname = `/api/print-pages/${parts[1]}/${parts[2]}/${parts[3]}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }
  url.pathname = `/lesson-html${url.pathname.slice("/concepts".length)}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/concepts/:concept", "/print", "/print/:path*"],
};
