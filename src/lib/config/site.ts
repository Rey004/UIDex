export function getSiteUrl(): string {
  const rawEnvUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null;
  const vercelPreviewUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : null;

  if (rawEnvUrl && !rawEnvUrl.includes("localhost")) {
    return rawEnvUrl.replace(/\/+$/, "");
  }

  return (
    vercelProdUrl ||
    vercelPreviewUrl ||
    rawEnvUrl ||
    "http://localhost:3000"
  ).replace(/\/+$/, "");
}

export function getPublicMcpEndpoint(): string {
  const explicit = process.env.NEXT_PUBLIC_MCP_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  return `${getSiteUrl()}/api/mcp`;
}

