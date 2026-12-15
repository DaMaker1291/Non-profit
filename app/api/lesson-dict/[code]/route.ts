import "@/lib/i18n"; // server: register every language dictionary
import { DICTS } from "@/lib/i18n-core";

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!/^[a-z]{2}$/.test(code) || !DICTS[code]) {
    return Response.json({ error: "unknown_language" }, { status: 404 });
  }
  return Response.json(
    { dict: DICTS[code] },
    { headers: { "cache-control": "public, max-age=31536000, immutable" } },
  );
}
