import { NextRequest, NextResponse, connection } from "next/server";
import { assertSafeExternalUrl } from "@/lib/extractor/url-safety";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB cap
const MAX_REDIRECTS = 4;

export async function GET(request: NextRequest) {
  await connection();

  const rawUrl = request.nextUrl.searchParams.get("url");
  if (!rawUrl) {
    return NextResponse.json({ error: "Missing url parameter" }, { status: 400 });
  }

  try {
    let currentUrl = (await assertSafeExternalUrl(rawUrl)).toString();
    let response: Response | null = null;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      await assertSafeExternalUrl(currentUrl);
      response = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(12_000),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept:
            "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location || hop === MAX_REDIRECTS) {
          return NextResponse.json({ error: "Redirect failed" }, { status: 502 });
        }
        currentUrl = (
          await assertSafeExternalUrl(new URL(location, currentUrl).toString())
        ).toString();
        continue;
      }

      break;
    }

    if (!response || !response.ok || !response.body) {
      return NextResponse.json({ error: "Image unavailable" }, { status: 404 });
    }

    const contentType =
      response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ??
      "";
    if (!contentType.startsWith("image/")) {
      await response.body.cancel().catch(() => undefined);
      return NextResponse.json(
        { error: "Upstream did not return an image" },
        { status: 415 }
      );
    }

    const contentLength = response.headers.get("content-length");
    if (contentLength && Number.parseInt(contentLength, 10) > MAX_IMAGE_BYTES) {
      await response.body.cancel().catch(() => undefined);
      return NextResponse.json({ error: "Image too large" }, { status: 413 });
    }

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > MAX_IMAGE_BYTES) {
          await reader.cancel().catch(() => undefined);
          return NextResponse.json({ error: "Image too large" }, { status: 413 });
        }
        chunks.push(value);
      }
    }

    const body = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }

    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox; default-src 'none'",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to proxy image" },
      { status: 422 }
    );
  }
}
