import { NextResponse } from "next/server";
import {
  accountFromRequest, accountOwningProfile, ensureProfileSecretFor, publicAccount, setAccountProfile,
} from "@/lib/server/auth";
// Claiming an account adopts a learner record — the record is read through the
// port, because on Postgres the file store holds none.
import { activeStorage } from "@/lib/server/storage-file";
import { publicProfileState } from "@/lib/server/store";
// The ONE credential comparison (lib/server/capability.ts) — a `===` here would
// be a second, weaker copy of a rule this module already centralises.
import { secretEquals } from "@/lib/server/capability";
import { readBody, str } from "../_shared";
// Adopting this device's guest profile onto the account writes to that profile
// (it mints its capability secret if it has none), so a store that cannot keep
// learner data refuses the claim rather than half-performing it.
import { storeWriteRefusalNow } from "@/lib/server/write-refusal";

/**
 * POST /api/auth/claim — attach the anonymous profile on THIS device to the
 * signed-in account, so work done before signing up is not lost.
 *
 * Refused when the account already has recorded answers: silently swapping one
 * learner's history for another's is exactly the kind of quiet data loss this
 * project must not do. The UI explains that instead.
 *
 * Also refused (profile_owned) when the profile on this device is already
 * another account's learner — a signed-out device still holds the session's
 * profile, and adopting it would put two accounts behind one record.
 */
export async function POST(req: Request): Promise<NextResponse> {
  const account = await accountFromRequest(req);
  if (!account) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const refusal = storeWriteRefusalNow();
  if (refusal) return refusal;

  const body = await readBody(req);
  const profileId = str(body.profileId);
  if (!profileId) return NextResponse.json({ error: "bad_profile" }, { status: 400 });

  const candidate = await activeStorage().getProfile(profileId);
  if (!candidate) return NextResponse.json({ error: "not_found" }, { status: 404 });
  // Same rule as sign-up, compared the same way: a profile that already bound a
  // secret needs that secret (constant-time — the central guard's `secretEquals`),
  // and a legacy profile that never bound one is claimed by the first secret
  // presented. An empty string is never a credential.
  const presented = str(body.secret);
  const proven = !candidate.secret || (presented.length > 0 && secretEquals(candidate.secret, presented));
  if (!proven) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  // Someone else's learner is not this device's guest work. Without this, a
  // sign-in could adopt a profile another account owns — the same "two accounts,
  // one learner" hole sign-up had — because the secret test above is satisfied
  // by any device that already held that profile's session.
  if (await accountOwningProfile(profileId, account.id)) {
    return NextResponse.json({ error: "profile_owned" }, { status: 409 });
  }

  const current = await activeStorage().getProfile(account.profileId);
  const currentHasWork = current ? Object.keys(current.progress).length > 0 : false;
  if (currentHasWork && account.profileId !== profileId) {
    return NextResponse.json({ error: "account_has_progress" }, { status: 409 });
  }

  const updated = await setAccountProfile(account.id, profileId);
  if (!updated) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const secret = await ensureProfileSecretFor(candidate);
  return NextResponse.json({ account: publicAccount(updated), profile: publicProfileState(candidate), secret });
}
