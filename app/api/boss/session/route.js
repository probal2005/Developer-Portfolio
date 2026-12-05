import { NextResponse } from "next/server";
import { checkCredentials, createSession, sameOrigin, sessionCookie, sessionLifetime } from "@/utils/boss/auth";

const attempts = new Map();
const windowMs = 15 * 60 * 1000;

function allowAttempt(address) {
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(key);
  }
  const entry = attempts.get(address);
  if (entry) return ++entry.count <= 8;
  if (attempts.size >= 2000) return false;
  attempts.set(address, { count: 1, expires: now + windowMs });
  return true;
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.VERCEL === "1",
  sameSite: "strict",
  path: "/",
};

export async function POST(request) {
  if (!sameOrigin(request)) return NextResponse.json({}, { status: 403 });
  const address = request.headers.get("x-vercel-forwarded-for") || "local";
  if (!allowAttempt(address)) return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });

  const input = await request.json().catch(() => null);
  const { email, password } = input || {};
  if (typeof email !== "string" || typeof password !== "string" || email.length > 254 || password.length > 256
    || !(await checkCredentials(email, password))) {
    return NextResponse.json({ error: "Email or password is incorrect." }, { status: 401 });
  }
  attempts.delete(address);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, createSession(), { ...cookieOptions, maxAge: sessionLifetime });
  return response;
}

export function DELETE(request) {
  if (!sameOrigin(request)) return NextResponse.json({}, { status: 403 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(sessionCookie, "", { ...cookieOptions, maxAge: 0 });
  return response;
}
