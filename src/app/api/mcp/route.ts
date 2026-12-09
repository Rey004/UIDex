import { NextResponse, connection } from "next/server";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { checkMcpRateLimit } from "@/lib/mcp/rate-limit";
import { createUidexMcpServer } from "@/lib/mcp/server";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Accept, Mcp-Session-Id, Last-Event-ID, Authorization",
};

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

function withCors(response: Response, extraHeaders?: Record<string, string>) {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(CORS_HEADERS)) {
    headers.set(k, v);
  }
  if (extraHeaders) {
    for (const [k, v] of Object.entries(extraHeaders)) {
      headers.set(k, v);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: Request) {
  await connection();
  const accept = request.headers.get("accept") || "";
  if (!accept.includes("text/event-stream")) {
    return NextResponse.json(
      {
        name: "uidex-mcp",
        version: "2.0.0",
        transport: "streamable-http",
        stateless: true,
        tools: [
          "search_libraries",
          "get_library_details",
          "compare_libraries",
          "search_design_skills",
          "get_design_skill",
          "get_library_usage",
        ],
        resources: [
          "uidex://catalog",
          "uidex://categories",
          "uidex://design-skills",
        ],
        prompts: ["recommend-ui-stack"],
        docsPath: "/mcp",
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  const server = createUidexMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  await server.connect(transport);
  const res = await transport.handleRequest(request);
  return withCors(res);
}

export async function POST(request: Request) {
  await connection();
  const ip = getClientIp(request);
  const rate = checkMcpRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        error: {
          code: -32029,
          message: `Rate limit exceeded. Retry in ${rate.retryAfterSeconds}s.`,
        },
        id: null,
      },
      {
        status: 429,
        headers: {
          ...CORS_HEADERS,
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  try {
    const server = createUidexMcpServer();
    const transport = new WebStandardStreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    await server.connect(transport);
    const res = await transport.handleRequest(request);
    return withCors(res, {
      "X-RateLimit-Remaining": String(rate.remaining),
    });
  } catch (err) {
    console.error("POST /api/mcp error:", err);
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        error: {
          code: -32603,
          message: "Internal MCP server error",
        },
        id: null,
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  await connection();
  const server = createUidexMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  await server.connect(transport);
  const res = await transport.handleRequest(request);
  return withCors(res);
}

