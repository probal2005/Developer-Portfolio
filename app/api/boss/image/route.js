import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import sharp from "sharp";
import { sameOrigin, sessionCookie, validSession } from "@/utils/boss/auth";

const imageTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const maxBytes = 3_000_000;

export async function POST(request) {
  if (!sameOrigin(request) || !validSession(request.cookies.get(sessionCookie)?.value)) {
    return Response.json({ error: "Sign in to upload an image." }, { status: 403 });
  }
  if (!imageTypes.has(request.headers.get("content-type")) || Number(request.headers.get("content-length")) > maxBytes) {
    return Response.json({ error: "Choose a JPG, PNG, AVIF, or WebP smaller than 3 MB." }, { status: 415 });
  }

  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > maxBytes) return Response.json({ error: "This image is larger than 3 MB." }, { status: 413 });

  const image = await sharp(Buffer.from(bytes), { limitInputPixels: 30_000_000 })
    .rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 88 }).toBuffer().catch(() => null);
  if (!image) return Response.json({ error: "The image could not be read." }, { status: 400 });

  const id = randomUUID();
  try {
    await put(`editor-images/${id}.webp`, image, { access: "private", contentType: "image/webp" });
    return Response.json({ url: `/api/boss/image/${id}` });
  } catch {
    return Response.json({ error: "Image upload failed. Try again." }, { status: 503 });
  }
}
