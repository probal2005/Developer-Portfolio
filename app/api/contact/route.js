import { createHash } from "node:crypto";
import nodemailer from "nodemailer";

export const runtime = "nodejs";
export const maxDuration = 20;

const windowSeconds = 600;
const attemptLimit = 5;
const byClient = new Map();

function reply(message, status, headers) {
  return Response.json({ success: status === 200, message }, { status, headers });
}

function contactFields(body) {
  if (!body || typeof body !== "object") return null;

  const { name, email, message, website } = body;
  if ([name, email, message].some((value) => typeof value !== "string") ||
      (website !== undefined && typeof website !== "string")) return null;

  const fields = { name: name.trim(), email: email.trim(), message: message.trim(), website };
  if (!fields.name || fields.name.length > 100 || /[\r\n]/.test(fields.name) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 254 ||
      !fields.message || fields.message.length > 2000) return null;

  return fields;
}

async function rateLimited(request) {
  const forwarded = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  const client = forwarded?.split(",")[0].trim() || "local";
  const key = createHash("sha256").update(client).digest("hex");
  const windowId = Math.floor(Date.now() / (windowSeconds * 1000));
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = process.env;

  if (url && token) {
    const redisKey = `portfolio:contact:${windowId}:${key}`;
    const response = await fetch(url + "/multi-exec", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([["INCR", redisKey], ["EXPIRE", redisKey, windowSeconds]]),
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw new Error("Contact rate limiter unavailable");
    const [count, expiry] = await response.json();
    if (!Number.isInteger(count?.result) || expiry?.result !== 1) throw new Error("Contact rate limiter failed");
    return count.result > attemptLimit;
  }

  for (const [id, entry] of byClient) {
    if (entry.windowId !== windowId) byClient.delete(id);
  }
  if (byClient.size >= 10000 && !byClient.has(key)) return true;

  const count = (byClient.get(key)?.count || 0) + 1;
  byClient.set(key, { windowId, count });
  return count > attemptLimit;
}

let transporter;
async function deliver({ name, email, message }) {
  const { EMAIL_ADDRESS, GMAIL_PASSKEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  const text = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  if (EMAIL_ADDRESS && GMAIL_PASSKEY) {
    transporter ??= nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_ADDRESS, pass: GMAIL_PASSKEY },
      connectionTimeout: 6000,
      greetingTimeout: 6000,
      socketTimeout: 10000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });

    await transporter.sendMail({
      from: { name: "Portfolio", address: EMAIL_ADDRESS },
      to: EMAIL_ADDRESS,
      subject: "New portfolio message",
      replyTo: email,
      text,
    });
    return;
  }

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok || !(await response.json()).ok) throw new Error("Telegram delivery failed");
    return;
  }

  throw new Error("Contact delivery is unconfigured");
}

export async function POST(request) {
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reply("Send the message as JSON.", 415);
  }

  let body;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply("Please complete the contact fields.", 400);
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let buffer = "";
    let bytes = 0;

    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16000) {
        await reader.cancel();
        return reply("The message is too long.", 413);
      }
      buffer += decoder.decode(value, { stream: true });
    }

    body = JSON.parse(buffer + decoder.decode());
  } catch {
    return reply("The message could not be read.", 400);
  }

  const fields = contactFields(body);
  if (!fields) return reply("Enter a name, valid email address, and message.", 400);
  if (fields.website) return reply("Message received.", 200);

  try {
    if (await rateLimited(request)) {
      return reply("Too many attempts. Please wait a few minutes or use the email link.", 429, { "Retry-After": String(windowSeconds) });
    }
    await deliver(fields);
    return reply("Message sent.", 200);
  } catch {
    console.error("Portfolio contact delivery unavailable");
    return reply("The form is temporarily unavailable. Please use the email link.", 503);
  }
}
