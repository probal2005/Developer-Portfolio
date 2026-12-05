import { BlobNotFoundError, get } from "@vercel/blob";
import { sessionCookie, validSession } from "@/utils/boss/auth";
import { readContent } from "@/utils/boss/storage";

export async function GET(request, { params }) {
  const { id } = await params;
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/.test(id)) return new Response(null, { status: 404 });
  try {
    if (!validSession(request.cookies.get(sessionCookie)?.value)) {
      const { edits } = await readContent();
      const url = `/api/boss/image/${id}`;
      const published = edits.some((item) => {
        if (item.field === "src") return item.value === url;
        if (item.field !== "credential" || !item.value) return false;
        const { image, artwork } = JSON.parse(item.value);
        return image === url || artwork === url;
      });
      if (!published) {
        return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
      }
    }
    const result = await get(`editor-images/${id}.webp`, { access: "private" });
    if (!result) return new Response(null, { status: 404 });
    return new Response(result.stream, {
      headers: { "Content-Type": "image/webp", "Cache-Control": "private, no-cache", "X-Content-Type-Options": "nosniff" },
    });
  } catch (error) {
    return new Response(null, { status: error instanceof BlobNotFoundError ? 404 : 503 });
  }
}
