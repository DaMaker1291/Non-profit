// ─────────────────────────────────────────────────────────────────────────────
// ONE LESSON OPEN, COUNTED.
//
// The browser posts four fields once per tab per lesson. This route stores a
// row and nothing else: no cookie is read or set, no IP address is read, no
// user-agent string is read, and no query string is logged. The body is bounded
// and validated before the store sees it, so a junk payload is refused instead
// of becoming a row.
//
// A count is never worth a broken lesson. If the store is missing, empty or
// unreachable, the answer is still 200 with `counted: false`; the page never
// learns that anything failed.
// ─────────────────────────────────────────────────────────────────────────────
import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { parseUsageEvent } from "@/lib/usage";
import { recordUsage } from "@/lib/server/usage-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "cache-control": "no-store" };

function fail(error: string, status: number, extra: Record<string, string> = {}) {
  return NextResponse.json({ error }, { status, headers: { ...NO_STORE, ...extra } });
}

export async function POST(request: Request): Promise<NextResponse> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().includes("application/json")) return fail("expected_json", 415);

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return fail("unreadable_body", 400);
  }
  if (raw.length > 512) return fail("body_too_large", 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail("invalid_json", 400);
  }

  const event = parseUsageEvent(body);
  if (!event) return fail("invalid_event", 400);

  // A real lesson, in the subject the event claims. This is the only check that
  // needs the genome, and it keeps arbitrary strings out of the store.
  const concept = getConcept(event.conceptId);
  if (!concept || concept.subject !== event.subject) return fail("unknown_lesson", 400);

  const { stored } = await recordUsage(event);
  return NextResponse.json({ ok: true, counted: stored }, { status: 200, headers: NO_STORE });
}

/** The count is a write-only surface. A GET is a mistake, not a read API. */
export function GET(): NextResponse {
  return fail("method_not_allowed", 405, { allow: "POST" });
}
