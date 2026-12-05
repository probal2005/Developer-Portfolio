import { BlobNotFoundError, get, put } from "@vercel/blob";
import { readFile, writeFile } from "node:fs/promises";

const pathname = "portfolio-published.json";
const initial = { revision: null, edits: [] };
const hasStorage = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export async function readContentVersion() {
  if (!process.env.VERCEL && process.env.BOSS_LOCAL_CONTENT) {
    return readFile(process.env.BOSS_LOCAL_CONTENT, "utf8").then((data) => ({ content: JSON.parse(data) })).catch((error) => {
      if (error.code === "ENOENT") return { content: initial };
      throw error;
    });
  }
  if (!hasStorage()) return { content: initial };
  try {
    const result = await get(pathname, { access: "private", useCache: false });
    return result ? { content: await new Response(result.stream).json(), etag: result.blob.etag } : { content: initial };
  } catch (error) {
    if (error instanceof BlobNotFoundError) return { content: initial };
    throw error;
  }
}

export async function readContent() {
  return (await readContentVersion()).content;
}

export async function publishContent(content, etag) {
  const serialized = JSON.stringify(content);
  if (!process.env.VERCEL && process.env.BOSS_LOCAL_CONTENT) {
    return writeFile(process.env.BOSS_LOCAL_CONTENT, serialized, { mode: 0o600 });
  }
  return put(pathname, serialized, {
    access: "private",
    allowOverwrite: Boolean(etag),
    ifMatch: etag,
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60,
  });
}
