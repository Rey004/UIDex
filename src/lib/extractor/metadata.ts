import * as cheerio from "cheerio";
import type { ExtractedMetadata } from "@/lib/types/library";
import {
  assertSafeExternalUrl,
  normalizeUrl,
  slugify,
} from "@/lib/extractor/url-safety";
import { resolveCoverImage } from "@/lib/types/library";

const MAX_HTML_BYTES = 2 * 1024 * 1024; // 2 MB cap
const MAX_REDIRECTS = 5;
const REQUEST_TIMEOUT_MS = 20_000;

const FETCH_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

function resolveAssetUrl(candidate: string | undefined, baseUrl: string): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  if (!trimmed || trimmed.startsWith("data:") || trimmed.startsWith("javascript:")) {
    return null;
  }
  try {
    const base = new URL(baseUrl);
    const resolved = new URL(trimmed, baseUrl);
    if (resolved.protocol !== "http:" && resolved.protocol !== "https:") {
      return null;
    }
    // Repair common Next.js missing metadataBase bug where og:image points to localhost:3000
    const host = resolved.hostname.toLowerCase();
    if (
      (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0") &&
      base.hostname !== "localhost" &&
      base.hostname !== "127.0.0.1"
    ) {
      return `${base.origin}${resolved.pathname}${resolved.search}`;
    }
    return resolved.toString();
  } catch {
    return null;
  }
}

async function checkImageCandidate(
  imageUrl: string | null,
  keepOnTimeout = true
): Promise<string | null> {
  if (!imageUrl) return null;
  try {
    await assertSafeExternalUrl(imageUrl);
    const res = await fetch(imageUrl, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(7000),
      headers: {
        "User-Agent": FETCH_HEADERS["User-Agent"],
        Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      },
    });
    const ct = res.headers.get("content-type")?.toLowerCase() ?? "";
    await res.body?.cancel().catch(() => undefined);

    if (res.status === 404 || res.status === 410) {
      return null;
    }
    if (res.ok && ct && !ct.startsWith("image/") && !ct.includes("octet-stream")) {
      return null;
    }
    return res.ok || keepOnTimeout ? imageUrl : null;
  } catch {
    return keepOnTimeout ? imageUrl : null;
  }
}

function cleanLibraryName(rawTitle: string, hostname: string): string {
  const cleaned = rawTitle
    .split(/\s+[|\-–—·:]\s+/)[0]
    ?.trim();
  if (cleaned && cleaned.length >= 2 && cleaned.length <= 50) {
    return cleaned;
  }
  const rootHost = hostname.replace(/^www\./, "").split(".")[0] ?? "library";
  return rootHost.charAt(0).toUpperCase() + rootHost.slice(1);
}

function normalizeGitHubRepoUrl(href: string): string | null {
  try {
    const u = new URL(href);
    if (u.hostname.toLowerCase() !== "github.com") return null;
    const parts = u.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    const [owner, repo] = parts;
    if (
      ["orgs", "topics", "explore", "marketplace", "settings", "sponsors"].includes(
        owner.toLowerCase()
      )
    ) {
      return null;
    }
    return `https://github.com/${owner}/${repo.replace(/\.git$/, "")}`;
  } catch {
    return null;
  }
}

async function readBoundedHtml(response: Response): Promise<string> {
  const contentLength = response.headers.get("content-length");
  if (contentLength && Number.parseInt(contentLength, 10) > MAX_HTML_BYTES) {
    throw new Error("Response exceeds maximum allowed size (2 MB)");
  }

  if (!response.body) {
    return "";
  }

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      totalBytes += value.byteLength;
      if (totalBytes > MAX_HTML_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new Error("Response body exceeded 2 MB safety limit");
      }
      chunks.push(value);
    }
  }

  const merged = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
}

export async function fetchAndExtractMetadata(
  inputUrl: string
): Promise<Omit<ExtractedMetadata, "duplicate">> {
  let currentUrl = (await assertSafeExternalUrl(inputUrl)).toString();
  let response: Response | null = null;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    await assertSafeExternalUrl(currentUrl);
    response = await fetch(currentUrl, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: FETCH_HEADERS,
    });

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        throw new Error("Redirect response missing Location header");
      }
      if (hop === MAX_REDIRECTS) {
        throw new Error("Too many redirects while fetching URL");
      }
      const nextUrl = new URL(location, currentUrl);
      currentUrl = (await assertSafeExternalUrl(nextUrl.toString())).toString();
      continue;
    }

    break;
  }

  if (!response || !response.ok) {
    throw new Error(
      `Target site returned HTTP ${response ? response.status : "unknown"}`
    );
  }

  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (
    !contentType.includes("text/html") &&
    !contentType.includes("application/xhtml+xml")
  ) {
    throw new Error(`Unsupported content-type: ${contentType || "unknown"}`);
  }

  const html = await readBoundedHtml(response);
  const $ = cheerio.load(html);
  const finalParsed = new URL(currentUrl);

  const rawTitle =
    $('meta[property="og:title"]').attr("content")?.trim() ||
    $('meta[name="og:title"]').attr("content")?.trim() ||
    $('meta[name="twitter:title"]').attr("content")?.trim() ||
    $('meta[property="twitter:title"]').attr("content")?.trim() ||
    $("title").first().text().trim() ||
    finalParsed.hostname;

  const description =
    $('meta[property="og:description"]').attr("content")?.trim() ||
    $('meta[name="og:description"]').attr("content")?.trim() ||
    $('meta[name="twitter:description"]').attr("content")?.trim() ||
    $('meta[property="twitter:description"]').attr("content")?.trim() ||
    $('meta[name="description"]').attr("content")?.trim() ||
    "";

  const rawOgImage = resolveAssetUrl(
    $('meta[property="og:image:secure_url"]').attr("content") ||
      $('meta[property="og:image"]').attr("content") ||
      $('meta[name="og:image"]').attr("content"),
    currentUrl
  );

  const rawTwitterImage = resolveAssetUrl(
    $('meta[name="twitter:image:src"]').attr("content") ||
      $('meta[name="twitter:image"]').attr("content") ||
      $('meta[property="twitter:image"]').attr("content"),
    currentUrl
  );

  const iconCandidates = [
    $('meta[property="og:logo"]').attr("content"),
    $('link[rel="icon"][type="image/svg+xml"]').attr("href"),
    $('link[rel="apple-touch-icon"]').attr("href"),
    $('link[rel="apple-touch-icon-precomposed"]').attr("href"),
    $('link[rel="icon"][sizes="192x192"]').attr("href"),
    $('link[rel="icon"][sizes="128x128"]').attr("href"),
    $('link[rel="icon"][sizes="96x96"]').attr("href"),
    $('link[rel="icon"]').attr("href"),
    $('link[rel="shortcut icon"]').attr("href"),
    "/favicon.ico",
  ]
    .map((href) => resolveAssetUrl(href, currentUrl))
    .filter((u): u is string => Boolean(u));

  const uniqueIcons = Array.from(new Set(iconCandidates));

  const [ogImageUrl, twitterImageUrl, ...iconChecks] = await Promise.all([
    checkImageCandidate(rawOgImage, true),
    rawTwitterImage && rawTwitterImage === rawOgImage
      ? Promise.resolve(null)
      : checkImageCandidate(rawTwitterImage, true),
    ...uniqueIcons.slice(0, 4).map((u) => checkImageCandidate(u, false)),
  ]);

  const resolvedTwitter =
    rawTwitterImage && rawTwitterImage === rawOgImage
      ? ogImageUrl
      : twitterImageUrl;
  const logoUrl =
    iconChecks.find((u): u is string => Boolean(u)) ?? uniqueIcons[0] ?? null;

  let docsUrl: string | null = null;
  let githubUrl: string | null = null;

  $("a[href]").each((_, el) => {
    const rawHref = $(el).attr("href");
    if (!rawHref) return;
    const resolved = resolveAssetUrl(rawHref, currentUrl);
    if (!resolved) return;

    if (!githubUrl) {
      const gh = normalizeGitHubRepoUrl(resolved);
      if (gh) githubUrl = gh;
    }

    if (!docsUrl) {
      const linkText = $(el).text().trim().toLowerCase();
      const parsedLink = new URL(resolved);
      const pathLower = parsedLink.pathname.toLowerCase();
      const isSameFamily =
        parsedLink.hostname === finalParsed.hostname ||
        parsedLink.hostname.endsWith(`.${finalParsed.hostname.replace(/^www\./, "")}`) ||
        parsedLink.hostname.startsWith("docs.");
      if (
        isSameFamily &&
        (pathLower.startsWith("/docs") ||
          pathLower.includes("/documentation") ||
          pathLower.startsWith("/guide") ||
          parsedLink.hostname.startsWith("docs.") ||
          linkText === "docs" ||
          linkText === "documentation" ||
          linkText === "get started")
      ) {
        docsUrl = resolved;
      }
    }
  });

  const name = cleanLibraryName(rawTitle, finalParsed.hostname);
  const suggestedSlug =
    slugify(name) || slugify(finalParsed.hostname.split(".")[0] ?? "library");
  const coverImageUrl = resolveCoverImage({
    ogImageUrl,
    twitterImageUrl: resolvedTwitter,
    logoUrl,
  });

  return {
    inputUrl,
    finalUrl: currentUrl,
    normalizedUrl: normalizeUrl(currentUrl),
    suggestedSlug,
    name,
    title: rawTitle,
    description,
    ogImageUrl,
    twitterImageUrl: resolvedTwitter,
    logoUrl,
    coverImageUrl,
    docsUrl,
    githubUrl,
  };
}
