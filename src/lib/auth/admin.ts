import crypto from "node:crypto";

export function isAdminAuthorized(request: Request): boolean {
  const configuredKey = process.env.ADMIN_INGEST_KEY;
  if (!configuredKey || configuredKey.length < 16) {
    return false;
  }

  const authHeader = request.headers.get("authorization");
  const headerKey = request.headers.get("x-admin-key");
  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : headerKey?.trim();

  if (!token) return false;

  const expected = Buffer.from(configuredKey, "utf8");
  const provided = Buffer.from(token, "utf8");

  if (expected.length !== provided.length) {
    return false;
  }

  return crypto.timingSafeEqual(expected, provided);
}
