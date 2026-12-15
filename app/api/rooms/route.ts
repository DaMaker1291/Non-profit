import "@/lib/i18n"; // server: register every language dictionary
import { NextResponse } from "next/server";
// A room is a record like a class: through the port, or a Postgres deployment keeps
// rooms in a JSON file its own classes cannot see.
import { activeStorage } from "@/lib/server/storage-file";
import { newId } from "@/lib/server/store";
// A store that cannot keep a learner record refuses the write and says why; this
// route turns that refusal into the honest 503 instead of a bare 500.
import { storeWriteRefusal } from "@/lib/server/write-refusal";
import { roomTutorTurn } from "@/lib/server/room-tutor";
import { getConcept } from "@/lib/genome";
import { SUBJECT_IDS } from "@/lib/subjects";
import { ingressLimitKey, pace } from "@/lib/server/limits";
import { AI_PER_PROCESS, AI_PROCESS_KEY, ROOM_ACTION_PER_ADDRESS, ROOM_MESSAGE_PER_ROOM } from "@/lib/server/rate-limit";
import type { StudyRoom, SubjectId } from "@/lib/types";

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ rooms: await activeStorage().listRooms() });
}

interface Body {
  action: "create" | "join" | "message" | "fork";
  id?: string;
  name?: string;
  subject?: StudyRoom["subject"];
  conceptIds?: string[];
  language?: string;
  handle?: string;
  text?: string;
}

export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body = (await req.json()) as Body;
    // A handle is shown to every reader of the room and becomes the message
    // author, so it is restricted to the characters a name needs. Anything else
    // is dropped rather than stored and rendered back.
    const handle = (body.handle ?? "student").trim().replace(/[^\w .-]/g, "").slice(0, 24) || "student";

    // ROOM ACTIONS ARE BOUNDED PER SOURCE when the deployment declares an
    // ingress, and paced (never refused) otherwise. Soft on purpose: a class of
    // forty joining one room is the expected traffic, not the attack.
    const addressGate = await pace(ingressLimitKey("rooms", req), ROOM_ACTION_PER_ADDRESS);
    if (addressGate) return addressGate;

    switch (body.action) {
      case "create": {
        const room: StudyRoom = {
          id: newId("room"),
          name: (body.name ?? "Untitled room").slice(0, 60),
          subject: (SUBJECT_IDS as readonly string[]).includes(body.subject ?? "")
            ? (body.subject as SubjectId)
            : "maths",
          // Only concepts the genome actually has: a room stores these and the
          // tutor uses them as its subject context, so an arbitrary string is a
          // stored value nothing can resolve.
          conceptIds: (body.conceptIds ?? [])
            .filter((id): id is string => typeof id === "string" && Boolean(getConcept(id)))
            .slice(0, 8),
          language: body.language ?? "en",
          createdBy: handle,
          createdAt: Date.now(),
          members: [handle],
          messages: [],
          nextMsgId: 1,
        };
        await activeStorage().saveRoom(room);
        return NextResponse.json({ room });
      }
      case "join": {
        if (!body.id) return NextResponse.json({ error: "bad request" }, { status: 400 });
        const upd = await activeStorage().updateRoomById(body.id, (room) => {
          if (!room.members.includes(handle)) room.members.push(handle);
          return { joined: handle };
        });
        if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
        return NextResponse.json({ room: upd.room });
      }
      case "message": {
        if (!body.id) return NextResponse.json({ error: "bad request" }, { status: 400 });
        // ── THE TURN HAPPENS OUTSIDE THE ROOM LOCK ────────────────────────
        // A tutor turn may call a model (bounded by its own timeout), and the
        // room lock must not be held across a network call: members are writing
        // to the same room. So: read the room, take the turn, then append the
        // message and the reply together under the lock, atomically.
        const current = await activeStorage().getRoom(body.id);
        if (!current) return NextResponse.json({ error: "not found" }, { status: 404 });
        // JOIN BEFORE YOU SPEAK. Posting used to add the handle to the room as a
        // side effect, so any caller who knew a room id could write into it.
        if (!current.members.includes(handle)) {
          return NextResponse.json({ error: "join_first" }, { status: 403 });
        }
        // EVERY MESSAGE CAN BE A PAID MODEL CALL, and this endpoint had no bound
        // at all — a loop against one room was a bill with no ceiling. The room
        // is the resource, so the hard bound is per room; the process-wide soft
        // bound is the same one the AI route spends, because a flood must not be
        // able to make the tutor unavailable everywhere.
        const roomGate = await pace(`room:message:${current.id}`, ROOM_MESSAGE_PER_ROOM);
        if (roomGate) return roomGate;
        await pace(AI_PROCESS_KEY, AI_PER_PROCESS);
        const text = (body.text ?? "").slice(0, 500);
        const turn = await roomTutorTurn({ room: current, message: text });
        const upd = await activeStorage().updateRoomById(body.id, (room) => {
          room.messages.push({
            id: `${room.nextMsgId++}`,
            author: handle,
            text,
            at: Date.now(),
            // The room's tutor replies in the room's declared language, through
            // the same door every other tutor surface uses — and the reply
            // carries WHO answered with it (lib/server/room-tutor.ts).
            tutorReply: turn.reply,
            tutorSource: turn.answerSource,
            tutorLabelKey: turn.labelKey,
            tutorUnavailable: turn.aiUnavailable,
            tutorFocus: turn.focus,
          });
          if (room.messages.length > 200) room.messages.splice(0, room.messages.length - 200);
          return { ok: true };
        });
        if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
        return NextResponse.json({ room: upd.room });
      }
      case "fork": {
        const src = body.id ? await activeStorage().getRoom(body.id) : null;
        if (!src) return NextResponse.json({ error: "not found" }, { status: 404 });
        const copy: StudyRoom = {
          ...src,
          id: newId("room"),
          name: `${src.name} (fork)`,
          createdBy: handle,
          createdAt: Date.now(),
          members: [handle],
          messages: [],
          nextMsgId: 1,
          forkOf: src.id,
        };
        await activeStorage().saveRoom(copy);
        return NextResponse.json({ room: copy });
      }
      default:
        return NextResponse.json({ error: "unknown action" }, { status: 400 });
    }
  } catch (e) {
    const refusal = storeWriteRefusal(e);
    if (refusal) return refusal;
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
