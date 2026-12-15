import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { arabicLessonFor } from "@/lib/lessons/authored/ar";

// THE ARABIC LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Arabic
// lessons. `/learn` asks for one only when the learner's teaching language is
// Arabic, and the public plain page asks for the Arabic document only when the
// language menu is set to Arabic. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? arabicLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Arabic lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "العربية نسخة أولية تنتظر مراجعة معلم عربي ناطق بالعربية.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
