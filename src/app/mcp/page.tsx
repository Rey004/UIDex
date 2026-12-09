import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AlertCircle, Cpu, Layers, Sparkles, Wrench } from "lucide-react";
import { McpDocsClient } from "@/components/mcp/McpDocsClient";
import { getPublicMcpEndpoint } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "UIDEX MCP Integration",
  description:
    "Connect Cursor, Claude Desktop, Claude Code, and VS Code to UIDEX via public Streamable HTTP MCP to search UI libraries, compare stacks, and fetch Design Skills.",
};

const MCP_TOOLS = [
  {
    name: "search_libraries",
    desc: "Filter published UI libraries by natural-language query, framework, styling, category, and pricing.",
  },
  {
    name: "get_library_details",
    desc: "Retrieve complete published metadata, official links, license, and features for a library slug.",
  },
  {
    name: "compare_libraries",
    desc: "Compare 2–5 libraries side-by-side across framework support, styling, pricing, docs, and use cases.",
  },
  {
    name: "search_design_skills",
    desc: "Find published Design Skills (SKILL.md) by query, category, tags, and client compatibility.",
  },
  {
    name: "get_design_skill",
    desc: "Download complete SKILL.md design instructions and references directly into your agent context.",
  },
  {
    name: "get_library_usage",
    desc: "Return verified installation notes, official documentation URLs, and limitations without fabricating APIs.",
  },
];

const EXAMPLE_PROMPTS = [
  "Use UIDEX MCP to find free React + Tailwind animation libraries and compare Aceternity UI vs Magic UI.",
  "Fetch the dashboard-design and accessibility Design Skills from UIDEX before scaffolding our admin table.",
  "Run recommend-ui-stack for a Next.js + Tailwind CSS analytics dashboard with charts and accessible forms.",
];

export default function McpPage() {
  const endpointUrl = getPublicMcpEndpoint();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          Model Context Protocol · Streamable HTTP
        </span>
        <h1 className="font-pixel mt-2 text-3xl leading-tight text-slate-950 sm:text-5xl">
          Your UI discovery toolkit,
          <span className="block text-blue-600">
            inside your AI coding workflow.
          </span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          Connect Cursor, Claude Desktop, Claude Code, VS Code, or any
          Streamable HTTP MCP client directly to UIDEX—no repo cloning, API
          keys, or paid accounts required.
        </p>
      </div>

      {/* Endpoint + Interactive Client Configs */}
      <div className="mt-8">
        <McpDocsClient endpointUrl={endpointUrl} />
      </div>

      {/* Tools Overview */}
      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Wrench className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2 className="font-pixel text-2xl text-slate-950">
            6 Built-In MCP Tools
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MCP_TOOLS.map((tool) => (
            <div
              key={tool.name}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs"
            >
              <code className="rounded-md bg-blue-50 px-2 py-1 font-mono text-xs font-semibold text-blue-700">
                {tool.name}
              </code>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                {tool.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Resources & Prompt */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
            <Layers className="h-4 w-4 text-blue-600" aria-hidden="true" />
            Read-Only Resources & Prompt
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            <li>
              <code className="font-mono text-xs text-blue-700">
                uidex://catalog
              </code>{" "}
              — Live published UI libraries directory summary
            </li>
            <li>
              <code className="font-mono text-xs text-blue-700">
                uidex://categories
              </code>{" "}
              — Library & Design Skill categories
            </li>
            <li>
              <code className="font-mono text-xs text-blue-700">
                uidex://design-skills
              </code>{" "}
              — Published Design Skills index
            </li>
            <li className="pt-1">
              <code className="rounded bg-[#0B1220] px-2 py-0.5 font-mono text-xs text-blue-300">
                recommend-ui-stack
              </code>{" "}
              — Prompt template grounded in UIDEX entries
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200/90 bg-white p-6">
          <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
            <Sparkles className="h-4 w-4 text-blue-600" aria-hidden="true" />
            Example Prompts
          </h2>
          <ul className="mt-4 space-y-2.5">
            {EXAMPLE_PROMPTS.map((prompt) => (
              <li
                key={prompt}
                className="rounded-xl border border-slate-200/80 bg-[#FAFBFD] p-3 text-xs leading-relaxed text-slate-700"
              >
                “{prompt}”
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Troubleshooting & Free-Tier Hosting Note */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
          <AlertCircle className="h-4 w-4 text-blue-600" aria-hidden="true" />
          Troubleshooting & Free-Tier Limits
        </h2>
        <div className="mt-3 grid gap-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2">
          <div>
            <p className="font-semibold text-slate-900">
              Connection not initializing?
            </p>
            <p className="mt-1">
              Verify the endpoint responds at{" "}
              <code className="font-mono text-slate-800">{endpointUrl}</code>{" "}
              in your browser (it returns a JSON server summary). For Claude
              Desktop, confirm Node.js is available so{" "}
              <code className="font-mono text-slate-800">npx mcp-remote</code>{" "}
              can run.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">
              Rate limits & zero-cost tier
            </p>
            <p className="mt-1">
              The public endpoint runs statelessly on free-tier infrastructure
              (60 req/min per IP) and exposes only published, reviewed{" "}
              <Link href="/explore" className="text-blue-600 hover:underline">
                libraries
              </Link>{" "}
              and{" "}
              <Link href="/skills" className="text-blue-600 hover:underline">
                Design Skills
              </Link>
              . High sustained traffic beyond free hosting quotas may require a
              dedicated plan.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

