import dns from "node:dns/promises";
import net from "node:net";

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata.google.internal",
  "metadata",
  "0.0.0.0",
]);

function ipv4ToInt(ip: string): number {
  const parts = ip.split(".").map((n) => Number.parseInt(n, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    throw new Error("Invalid IPv4 address");
  }
  return (
    ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0
  );
}

function inCidr4(ip: string, cidrBase: string, prefixLen: number): boolean {
  const ipNum = ipv4ToInt(ip);
  const baseNum = ipv4ToInt(cidrBase);
  const mask = prefixLen === 0 ? 0 : (~0 << (32 - prefixLen)) >>> 0;
  return (ipNum & mask) === (baseNum & mask);
}

export function isPrivateOrReservedIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().split("%")[0];

  if (net.isIPv4(ip)) {
    return (
      inCidr4(ip, "0.0.0.0", 8) || // "This" network
      inCidr4(ip, "10.0.0.0", 8) || // Private RFC1918
      inCidr4(ip, "100.64.0.0", 10) || // CGNAT RFC6598
      inCidr4(ip, "127.0.0.0", 8) || // Loopback
      inCidr4(ip, "169.254.0.0", 16) || // Link-local / Cloud metadata
      inCidr4(ip, "172.16.0.0", 12) || // Private RFC1918
      inCidr4(ip, "192.0.0.0", 24) || // IETF protocol assignments
      inCidr4(ip, "192.0.2.0", 24) || // TEST-NET-1
      inCidr4(ip, "192.168.0.0", 16) || // Private RFC1918
      inCidr4(ip, "198.18.0.0", 15) || // Benchmarking
      inCidr4(ip, "198.51.100.0", 24) || // TEST-NET-2
      inCidr4(ip, "203.0.113.0", 24) || // TEST-NET-3
      inCidr4(ip, "224.0.0.0", 4) || // Multicast
      inCidr4(ip, "240.0.0.0", 4) // Reserved / Broadcast
    );
  }

  if (net.isIPv6(ip)) {
    if (ip === "::" || ip === "::1") return true;
    // IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
    if (ip.startsWith("::ffff:")) {
      const mapped = ip.slice(7);
      if (net.isIPv4(mapped)) {
        return isPrivateOrReservedIp(mapped);
      }
      const hexParts = mapped.split(":");
      if (hexParts.length === 2) {
        const hi = Number.parseInt(hexParts[0], 16);
        const lo = Number.parseInt(hexParts[1], 16);
        if (!Number.isNaN(hi) && !Number.isNaN(lo)) {
          const ipv4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
          return isPrivateOrReservedIp(ipv4);
        }
      }
    }
    // Unique local (fc00::/7), link-local (fe80::/10), multicast (ff00::/8), unspecified
    if (
      ip.startsWith("fc") ||
      ip.startsWith("fd") ||
      ip.startsWith("fe8") ||
      ip.startsWith("fe9") ||
      ip.startsWith("fea") ||
      ip.startsWith("feb") ||
      ip.startsWith("ff")
    ) {
      return true;
    }
    return false;
  }

  // Unrecognized IP format: fail closed
  return true;
}

export async function assertSafeExternalUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Invalid URL format");
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Only http and https URLs are supported");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs with embedded credentials are not allowed");
  }

  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    !hostname ||
    BLOCKED_HOSTNAMES.has(hostname) ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    hostname.endsWith(".arpa")
  ) {
    throw new Error("Target hostname is not permitted");
  }

  if (net.isIP(hostname)) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error("Private or reserved IP addresses are not permitted");
    }
    return parsed;
  }

  let resolved: { address: string; family: number }[];
  try {
    resolved = await dns.lookup(hostname, { all: true, verbatim: true });
  } catch {
    throw new Error(`Could not resolve hostname: ${hostname}`);
  }

  if (!resolved.length) {
    throw new Error(`No DNS records found for ${hostname}`);
  }

  for (const entry of resolved) {
    if (isPrivateOrReservedIp(entry.address)) {
      throw new Error("Target resolves to a private or reserved IP address");
    }
  }

  return parsed;
}

export function normalizeUrl(rawUrl: string): string {
  const parsed = new URL(rawUrl.trim());
  const protocol = "https:";
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const port =
    parsed.port && parsed.port !== "80" && parsed.port !== "443"
      ? `:${parsed.port}`
      : "";

  const cleanParams = new URLSearchParams();
  for (const [k, v] of parsed.searchParams.entries()) {
    const key = k.toLowerCase();
    if (!key.startsWith("utm_") && key !== "ref" && key !== "source") {
      cleanParams.append(k, v);
    }
  }
  const query = cleanParams.toString();
  const path =
    parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");

  return `${protocol}//${host}${port}${path}${query ? `?${query}` : ""}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}
