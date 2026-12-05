import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
export const sessionCookie = "portfolio_boss_session";
export const sessionLifetime = 8 * 60 * 60;

export async function checkCredentials(email, password) {
  const [salt, expected] = (process.env.BOSS_PASSWORD_HASH || "").split(":");
  if (!process.env.BOSS_SESSION_KEY || !salt || !/^[0-9a-f]{128}$/.test(expected || "")) return false;
  const actual = await deriveKey(password, salt, 64);
  return timingSafeEqual(actual, Buffer.from(expected, "hex"))
    && email.trim().toLowerCase() === process.env.BOSS_EMAIL?.toLowerCase();
}

function signature(value) {
  return createHmac("sha256", process.env.BOSS_SESSION_KEY)
    .update(value).update(process.env.BOSS_PASSWORD_HASH || "").digest("hex");
}

export function createSession() {
  const value = `${Math.floor(Date.now() / 1000) + sessionLifetime}.${randomBytes(24).toString("hex")}`;
  return `${value}.${signature(value)}`;
}

export function validSession(token) {
  if (!process.env.BOSS_SESSION_KEY || !/^\d{10}\.\w{48}\.[a-f0-9]{64}$/.test(token || "")) return false;
  const [expiry, nonce, provided] = token.split(".");
  return Number(expiry) > Date.now() / 1000
    && timingSafeEqual(Buffer.from(provided, "hex"), Buffer.from(signature(`${expiry}.${nonce}`), "hex"));
}

export function sameOrigin(request) {
  return request.headers.get("origin") === new URL(request.url).origin;
}
