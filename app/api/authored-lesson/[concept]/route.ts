import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";

// THE ENGLISH LESSON, FETCHED AFTER FIRST PAINT.
//
// The /learn lesson page needs ONE authored lesson. Importing the authored index
// into that client page bundled all 136 English lessons in one JavaScript chunk
// (about 1.5 MB compressed) for every learner, even on a lesson with no plan.
// The page now asks for its own concept's lesson here, with the same caching
// and the same 404 meaning "no authored lesson" as the translated draft routes.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? authoredLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no authored lesson" }, { status: 404 });
  }
  return NextResponse.json(
    { lesson },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
