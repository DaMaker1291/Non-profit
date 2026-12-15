import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { swahiliLessonFor } from "@/lib/lessons/authored/sw";

// THE SWAHILI LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Swahili
// lessons. `/learn` asks for one only when the learner's teaching language is
// Swahili, and the public plain page asks for the Swahili document only when
// the language menu is set to Swahili. This route is the one place that serves
// the draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? swahiliLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Swahili lesson" }, { status: 404 });
  }
  return NextResponse.json(
    { lesson, draft: true, notice: "Rasimu ya Kiswahili; bado mwalimu asilia wa Kiswahili hajakagua." },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
