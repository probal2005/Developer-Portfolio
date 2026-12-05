import { BlobPreconditionFailedError } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { sameOrigin, sessionCookie, validSession } from "@/utils/boss/auth";
import { validEdits } from "@/utils/boss/content";
import { publishContent, readContent, readContentVersion } from "@/utils/boss/storage";

const noStore = { "Cache-Control": "no-store" };
const json = (value, status = 200) => NextResponse.json(value, { status, headers: noStore });

export async function GET() {
  try {
    return json(await readContent());
  } catch {
    return json({ error: "Published content is temporarily unavailable." }, 503);
  }
}

export async function PUT(request) {
  if (!sameOrigin(request) || !validSession(request.cookies.get(sessionCookie)?.value)) {
    return json({ error: "Sign in to publish changes." }, 403);
  }
  const body = await request.text();
  if (body.length > 1_000_000) return json({ error: "This update is too large." }, 413);
  let input;
  try {
    input = JSON.parse(body);
  } catch {
    return json({ error: "Invalid update." }, 400);
  }
  if (!validEdits(input?.edits)) return json({ error: "One or more edits are invalid." }, 400);

  try {
    const { content: current, etag } = await readContentVersion();
    if (input.revision !== current.revision) {
      return json({ error: "A newer version is live. Reload the editor before publishing." }, 409);
    }
    const update = { revision: randomUUID(), edits: input.edits };
    await publishContent(update, etag);
    return json(update);
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError || /blob already exists/i.test(error.message || "")) {
      return json({ error: "A newer version is live. Reload the editor before publishing." }, 409);
    }
    return json({ error: "Publishing failed. Your draft is still open." }, 503);
  }
}
