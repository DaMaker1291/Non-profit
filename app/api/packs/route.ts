import { NextResponse } from "next/server";
// Shared packs are records like any other. On Postgres these four file functions
// read and wrote a JSON file no other backend could see.
import { activeStorage } from "@/lib/server/storage-file";
import { storeWriteRefusal } from "@/lib/server/write-refusal";
// THE CAPABILITY, NOT THE ID. This route used to accept any existing profile id
// as proof of identity, so a known id could publish packs attributed to that
// learner and could inflate any pack's `helpful` count without limit. A profile
// id is not a credential (lib/server/capability.ts) — the same rule every other
// learner door follows applies here, and the smoke test already sends it.
import { authorisedProfile } from "@/lib/server/auth";
import { learnerLimitKey, pace } from "@/lib/server/limits";
import { PACK_WRITE_PER_LEARNER } from "@/lib/server/rate-limit";
import { getConcept } from "@/lib/genome";
import type { StudyPack } from "@/lib/types";

const MAX_BODY = 2000;

interface CreateBody { id: string; conceptId: string; title: string; body: string; language?: string; secret?: string }
interface ForkBody { id: string; packId: string; language?: string; title?: string; body?: string; secret?: string }
interface HelpfulBody { id: string; packId: string; secret?: string }

type Payload =
  | (CreateBody & { action: "create" })
  | (ForkBody & { action: "fork" })
  | (HelpfulBody & { action: "helpful" });

async function handle(req: Request): Promise<NextResponse> {
  try {
    const payload = (await req.json()) as Payload;
    if (!payload?.id || !payload?.action) {
      return NextResponse.json({ error: "bad request" }, { status: 400 });
    }
    // 401, not 404: a caller cannot tell "wrong secret" from "no such learner",
    // which is the same answer every other learner door gives.
    const profile = await authorisedProfile(req, payload.id, payload.secret ?? null);
    if (!profile) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    // Every action here writes, and a pack is public content held for every
    // learner on the deployment, so the write is bounded by the learner whose
    // capability was just proved — an unforgeable key.
    const gate = await pace(learnerLimitKey("pack", profile.profile.id), PACK_WRITE_PER_LEARNER);
    if (gate) return gate;

    if (payload.action === "create") {
      const { conceptId, title, body: text } = payload;
      if (!conceptId || !getConcept(conceptId)) {
        return NextResponse.json({ error: "unknown concept" }, { status: 400 });
      }
      if (typeof title !== "string" || !title.trim() || title.length > 120) {
        return NextResponse.json({ error: "title required (max 120)" }, { status: 400 });
      }
      if (typeof text !== "string" || !text.trim() || text.length > MAX_BODY) {
        return NextResponse.json({ error: `body required (max ${MAX_BODY})` }, { status: 400 });
      }
      const pack: StudyPack = {
        id: `pack_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
        conceptId,
        language: typeof payload.language === "string" && payload.language ? payload.language : profile.profile.language,
        title: title.trim(),
        body: text.trim(),
        author: profile.profile.handle ?? "",
        createdAt: Date.now(),
        helpful: 0,
      };
      await activeStorage().savePack(pack);
      return NextResponse.json({ pack });
    }

    if (payload.action === "fork") {
      const parent = (await activeStorage().readAllPacks()).find((p) => p.id === payload.packId);
      if (!parent) return NextResponse.json({ error: "pack not found" }, { status: 404 });
      const fork: StudyPack = {
        ...parent,
        id: `pack_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
        forkOf: parent.forkOf ?? parent.id,
        language: typeof payload.language === "string" && payload.language ? payload.language : parent.language,
        title: typeof payload.title === "string" && payload.title.trim() && payload.title.length <= 120 ? payload.title.trim() : parent.title,
        body: typeof payload.body === "string" && payload.body.trim() && payload.body.length <= MAX_BODY ? payload.body.trim() : parent.body,
        author: profile.profile.handle ?? "",
        createdAt: Date.now(),
        helpful: 0,
      };
      await activeStorage().savePack(fork);
      return NextResponse.json({ pack: fork });
    }

    if (payload.action === "helpful") {
      const pack = (await activeStorage().readAllPacks()).find((p) => p.id === payload.packId);
      if (!pack) return NextResponse.json({ error: "pack not found" }, { status: 404 });
      pack.helpful += 1;
      await activeStorage().savePack(pack);
      return NextResponse.json({ helpful: pack.helpful });
    }

    return NextResponse.json({ error: "unknown action" }, { status: 400 });
  } catch (e) {
    // A shared pack is learner-written content and is stored like one: a store
    // that cannot keep it answers 503 with its reason, not a bare 400.
    const refusal = storeWriteRefusal(e);
    if (refusal) return refusal;
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}

export async function POST(req: Request): Promise<NextResponse> {
  return handle(req);
}

export async function GET(req: Request): Promise<NextResponse> {
  const conceptId = new URL(req.url).searchParams.get("conceptId") ?? "";
  if (!getConcept(conceptId)) {
    return NextResponse.json({ error: "unknown concept" }, { status: 400 });
  }
  return NextResponse.json({ packs: await activeStorage().listPacks(conceptId) });
}
