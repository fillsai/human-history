import type { NextRequest } from "next/server";
import { get } from "@vercel/blob";
import { COOKIE_NAME, isUnlocked, validateLibraryPath } from "@/lib/library-guard";
import { PDF_ALLOWLIST } from "@/lib/library";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const BASE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
} as const;

function json(status: number, error: string, extra: Record<string, string> = {}) {
  return Response.json({ error }, { status, headers: { ...BASE_HEADERS, ...extra } });
}

async function serve(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }, head: boolean) {
  const { path } = await ctx.params;

  // 1. Validate the pathname. The raw URL is checked too: a "%" anywhere means an encoded trick.
  const rawPath = new URL(request.url).pathname;
  if (rawPath.includes("%") || rawPath.includes("//") || rawPath.includes("\\")) return json(400, "Invalid path");
  const check = validateLibraryPath(path, PDF_ALLOWLIST);
  if (!check.ok && check.reason !== "not-in-catalog") return json(400, "Invalid path");

  // 2. Passcode cookie.
  if (!process.env.LIBRARY_PASSCODE) return json(503, "The library is not configured");
  if (!isUnlocked(request.cookies.get(COOKIE_NAME)?.value)) {
    return json(401, "Passcode required", { "WWW-Authenticate": 'Cookie realm="library"' });
  }

  // 3. Catalog allowlist.
  if (!check.ok) return json(404, "Not found");

  // 4. Blob.
  if (!process.env.BLOB_READ_WRITE_TOKEN) return json(503, "The PDF store is not connected yet");

  const forward: Record<string, string> = {};
  const range = request.headers.get("range");
  if (range && /^bytes=\d*-\d*(,\s*\d*-\d*)*$/.test(range)) forward.range = range;
  const ifRange = request.headers.get("if-range");
  if (forward.range && ifRange) forward["if-range"] = ifRange;

  let result;
  try {
    result = await get(check.pathname, {
      access: "private",
      ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
      headers: forward,
    });
  } catch {
    return json(502, "The PDF store is unavailable");
  }
  if (!result) return json(404, "This book has not been uploaded yet");

  const filename = check.pathname.split("/").pop() ?? "book.pdf";
  const headers = new Headers({
    ...BASE_HEADERS,
    "Cache-Control": "private, max-age=300",
    "Content-Type": "application/pdf",
    "Content-Disposition": `inline; filename="${filename}"`,
    "Accept-Ranges": "bytes",
  });
  const etag = result.headers.get("etag") ?? result.blob.etag;
  if (etag) headers.set("ETag", etag);

  if (result.statusCode === 304) return new Response(null, { status: 304, headers });

  const contentLength = result.headers.get("content-length");
  if (contentLength) headers.set("Content-Length", contentLength);
  const contentRange = result.headers.get("content-range");
  if (contentRange) headers.set("Content-Range", contentRange);

  if (head) {
    await result.stream.cancel();
    return new Response(null, { status: 200, headers });
  }
  return new Response(result.stream, { status: contentRange ? 206 : 200, headers });
}

export function GET(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return serve(request, ctx, false);
}

export function HEAD(request: NextRequest, ctx: { params: Promise<{ path?: string[] }> }) {
  return serve(request, ctx, true);
}
