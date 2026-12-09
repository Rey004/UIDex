export interface Env {
  UIDEX_ORIGIN: string;
}

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Session-Id, Last-Event-ID, Authorization",
};

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/mcp" && url.pathname !== "/api/mcp") {
      return new Response("Not Found", { status: 404 });
    }

    const origin = (env.UIDEX_ORIGIN || "").replace(/\/+$/, "");
    if (!origin) {
      return new Response(
        JSON.stringify({
          error: "UIDEX_ORIGIN secret/variable is not configured on Worker.",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const targetUrl = `${origin}/api/mcp`;
    const proxied = await fetch(targetUrl, {
      method: request.method,
      headers: request.headers,
      body:
        request.method === "GET" || request.method === "HEAD"
          ? undefined
          : request.body,
    });

    const headers = new Headers(proxied.headers);
    for (const [k, v] of Object.entries(CORS_HEADERS)) {
      headers.set(k, v);
    }

    return new Response(proxied.body, {
      status: proxied.status,
      statusText: proxied.statusText,
      headers,
    });
  },
};

export default worker;

