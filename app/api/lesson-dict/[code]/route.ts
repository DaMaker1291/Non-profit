import "@/lib/i18n"; // server: register every language dictionary
import { DICTS } from "@/lib/i18n-core";
import { DRAFT_TEACHING_CHROME } from "@/lib/i18n-dicts/draft-teaching";

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!/^[a-z]{2}$/.test(code)) {
    return Response.json({ error: "unknown_language" }, { status: 404 });
  }
  // The three draft teaching languages (ha, am, vi) are not interface
  // languages and are not in DICTS; the lesson page still needs their chrome
  // labels so its navigation does not fall back to English (and so the plain
  // client does not log a 404 on every such page). See draft-teaching.ts.
  const dict = DICTS[code] ?? DRAFT_TEACHING_CHROME[code];
  if (!dict) {
    return Response.json({ error: "unknown_language" }, { status: 404 });
  }
  return Response.json(
    { dict },
    { headers: { "cache-control": "public, max-age=31536000, immutable" } },
  );
}
