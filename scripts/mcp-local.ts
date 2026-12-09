import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadEnvFiles } from "../src/lib/db/sync";
import { createUidexMcpServer } from "../src/lib/mcp/server";

loadEnvFiles();

async function main() {
  const server = createUidexMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("[uidex:mcp] Stdio MCP server running.");
}

main().catch((err) => {
  console.error("[uidex:mcp] Fatal error:", err);
  process.exit(1);
});

