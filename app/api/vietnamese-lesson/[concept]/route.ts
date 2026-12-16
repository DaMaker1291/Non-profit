import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { vietnameseLessonFor } from "@/lib/lessons/authored/vi";

// THE VIETNAMESE LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Vietnamese
// lessons. `/learn` asks for one only when the learner's teaching language is
// Vietnamese, and the public plain page asks for the Vietnamese document only when the
// language menu is set to Vietnamese. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? vietnameseLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Vietnamese lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "Bài học tiếng Việt này là bản nháp của máy; chưa có giáo viên người Việt bản ngữ nào kiểm tra.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
