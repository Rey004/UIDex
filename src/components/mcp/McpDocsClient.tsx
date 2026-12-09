"use client";

import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface McpDocsClientProps {
  endpointUrl: string;
}

type ClientId = "cursor" | "claude-code" | "claude-desktop" | "vscode" | "other";

export function McpDocsClient({ endpointUrl }: McpDocsClientProps) {
  const [activeClient, setActiveClient] = useState<ClientId>("cursor");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const clientConfigs: Record<
    ClientId,
    { label: string; fileHint: string; code: string; steps: string[] }
  > = {
    cursor: {
      label: "Cursor",
      fileHint: ".cursor/mcp.json (project) or ~/.cursor/mcp.json (global)",
      code: JSON.stringify(
        {
          mcpServers: {
            uidex: {
              url: endpointUrl,
            },
          },
        },
        null,
        2
      ),
      steps: [
        "In Cursor, open Settings → Tools & MCP, or create a file named .cursor/mcp.json inside your project folder.",
        "Copy the snippet above, paste it into the file, and save.",
        "Look for a green status dot next to uidex—then ask Cursor in chat: \"Use uidex to find free React UI libraries.\"",
      ],
    },
    "claude-code": {
      label: "Claude Code",
      fileHint: "Terminal command (adds UIDEX to Claude Code)",
      code: `claude mcp add --transport http uidex ${endpointUrl}`,
      steps: [
        "Open your terminal (inside any folder) and paste the command above.",
        "Press Enter, then run claude mcp list to confirm uidex is connected.",
        "Open Claude Code and ask it to search uidex libraries or apply a Design Skill.",
      ],
    },
    "claude-desktop": {
      label: "Claude Desktop",
      fileHint: "claude_desktop_config.json (auto-bridges remote HTTP)",
      code: JSON.stringify(
        {
          mcpServers: {
            uidex: {
              command: "npx",
              args: ["-y", "mcp-remote", endpointUrl],
            },
          },
        },
        null,
        2
      ),
      steps: [
        "Open Claude Desktop → Settings → Developer → Edit Config to open your config file.",
        "Paste the uidex block inside mcpServers (make sure Node.js is installed so npx works) and save.",
        "Fully quit and reopen Claude Desktop—you will see the uidex tools ready in chat.",
      ],
    },
    vscode: {
      label: "VS Code",
      fileHint: ".vscode/mcp.json (VS Code Copilot Agent Mode)",
      code: JSON.stringify(
        {
          servers: {
            uidex: {
              type: "http",
              url: endpointUrl,
            },
          },
        },
        null,
        2
      ),
      steps: [
        "Create a .vscode/mcp.json file inside your project folder and paste the snippet above.",
        "Click the small Start button that appears above the server block in VS Code.",
        "Switch Copilot Chat to Agent mode and ask it to browse uidex libraries or skills.",
      ],
    },
    other: {
      label: "Other Clients",
      fileHint: "Streamable HTTP URL or local terminal mode",
      code: `# Paste this Streamable HTTP URL in Windsurf, Antigravity, Zed, or Cline:\n${endpointUrl}\n\n# Or run locally from this repo over stdio:\nnpx tsx scripts/mcp-local.ts`,
      steps: [
        "Open your AI editor's MCP settings and choose HTTP / Remote URL transport.",
        "Paste the uidex endpoint URL above and save/reload your MCP servers.",
        "Start a new chat and ask your AI assistant to search UIDEX libraries or skills.",
      ],
    },
  };

  const current = clientConfigs[activeClient];

  return (
    <div className="space-y-6">
      {/* Beginner-Friendly 3-Step Overview */}
      <ol className="grid gap-3 sm:grid-cols-3">
        <li className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            1
          </span>
          <h2 className="mt-2 text-sm font-semibold text-slate-950">
            Copy the UIDEX Link
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            No sign-up or API key needed—everything connects over one public URL.
          </p>
        </li>
        <li className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            2
          </span>
          <h2 className="mt-2 text-sm font-semibold text-slate-950">
            Pick Your AI Editor
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            Choose Cursor, Claude, VS Code, or another client below and paste the config.
          </p>
        </li>
        <li className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 font-mono text-xs font-bold text-white">
            3
          </span>
          <h2 className="mt-2 text-sm font-semibold text-slate-950">
            Ask in Chat
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
            Start a new chat and ask for UI libraries, comparisons, or SKILL.md rules.
          </p>
        </li>
      </ol>

      {/* Endpoint Copy Pill */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0B1220] p-4 text-white sm:flex-row sm:items-center sm:p-5">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-blue-400 uppercase">
            <span className="h-2 w-2 rounded-[2px] bg-blue-500" />
            Public Streamable HTTP Endpoint
          </span>
          <p className="mt-1 truncate font-mono text-sm text-slate-100 sm:text-base">
            {endpointUrl}
          </p>
        </div>
        <button
          type="button"
          onClick={() => copyText("endpoint", endpointUrl)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
        >
          {copiedId === "endpoint" ? (
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copiedId === "endpoint" ? "Copied URL" : "Copy Endpoint"}</span>
        </button>
      </div>

      {/* Tabbed Setup Guide */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:p-7">
        <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
          {(Object.keys(clientConfigs) as ClientId[]).map((clientId) => {
            const active = activeClient === clientId;
            return (
              <button
                key={clientId}
                type="button"
                onClick={() => setActiveClient(clientId)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-[#0B1220] bg-[#0B1220] text-white"
                    : "border-slate-200 bg-[#FAFBFD] text-slate-700 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {clientConfigs[clientId].label}
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500">
              <Terminal className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              {current.fileHint}
            </span>
            <button
              type="button"
              onClick={() => copyText(activeClient, current.code)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#FAFBFD] px-3 py-1.5 font-mono text-xs font-medium text-slate-800 hover:border-blue-300 hover:text-blue-700"
            >
              {copiedId === activeClient ? (
                <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
              <span>{copiedId === activeClient ? "Copied" : "Copy Config"}</span>
            </button>
          </div>

          <pre className="mt-3 overflow-x-auto rounded-2xl border border-slate-800 bg-[#0B1220] p-4 font-mono text-xs leading-relaxed text-blue-100">
            {current.code}
          </pre>

          <ol className="mt-4 space-y-2 text-sm text-slate-600">
            {current.steps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 font-mono text-[11px] font-semibold text-blue-700">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

