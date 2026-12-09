import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, Sparkles, Terminal } from "lucide-react";

export function ExploreDualSplitSection({
  libraryCount,
  skillCount,
}: {
  libraryCount: number;
  skillCount: number;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid gap-5 md:grid-cols-2">
        {/* Left Half: Explore Libraries */}
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-blue-300 hover:shadow-[0_16px_38px_-16px_rgba(37,99,235,0.22)] sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-2 w-2 rounded-[2px] bg-blue-600"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 font-mono text-base font-bold text-blue-600">
                ⊞
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase">
                UI Directory · {libraryCount} Indexed
              </span>
            </div>

            <h2 className="font-pixel mt-4 text-3xl text-slate-950 sm:text-4xl">
              Explore Libraries
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
              Browse component kits, headless primitives, motion engines, CSS
              systems, and icon packs. Filter by framework or compare stacks
              side-by-side.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Components", "Design Systems", "Motion", "Icons", "Data Viz"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 bg-[#FAFBFD] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95"
            >
              <span>Explore Library Directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Half: Explore Skills */}
        <div className="bg-atlas-grid-blue group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-blue-200/90 p-6 shadow-2xs transition-all duration-200 hover:border-blue-400 hover:shadow-[0_16px_38px_-16px_rgba(37,99,235,0.25)] sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-2 w-2 rounded-[2px] bg-[#0B1220]"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1220] text-blue-400">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-semibold tracking-wider text-[#0B1220] uppercase">
                Agent Skills · {skillCount} SKILL.md Packs
              </span>
            </div>

            <h2 className="font-pixel mt-4 text-3xl text-slate-950 sm:text-4xl">
              Explore Skills
            </h2>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
              Grab reusable UI/UX instruction packs for dashboards,
              typography, responsive design, forms, and accessibility—copy or
              download as Agent Skills bundles.
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {["SKILL.md", "Dashboards", "Typography", "Accessibility", ".zip"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-blue-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-blue-700"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-blue-200/60 pt-5">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:border-blue-500 hover:bg-slate-900 active:scale-95"
            >
              <span>Explore Design Skills</span>
              <ArrowRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeMcpFeatureSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1220] bg-[linear-gradient(to_right,rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:22px_22px] p-6 text-white shadow-[0_20px_50px_-20px_rgba(11,18,32,0.65)] sm:p-10">
        {/* Ambient cobalt aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.35)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          {/* Left Pitch (clean & decluttered) */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-600/15 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-blue-300 uppercase">
              <Cpu className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              UIDEX MCP · Streamable HTTP
            </span>

            <h2 className="font-pixel mt-4 text-3xl leading-tight text-white sm:text-4xl">
              Give your AI coding agent{" "}
              <span className="text-blue-400">taste &amp; UI context.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
              Connect Cursor, Claude Code, Claude Desktop, or VS Code to UIDEX
              MCP to search UI libraries, compare stacks side-by-side, and pull
              Design Skills directly inside your editor.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                href="/mcp"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-4px_rgba(37,99,235,0.55)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
              >
                <span>Connect UIDEX MCP</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                6 Tools · Zero setup
              </span>
            </div>
          </div>

          {/* Right Terminal Preview (no horizontal scrollbar, wrapped cleanly) */}
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl border border-slate-700/80 bg-[#060B14] p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-blue-500" />
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-slate-700" />
                  <span className="ml-2 font-mono text-[11px] text-slate-400">
                    .cursor/mcp.json
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-blue-600/20 px-2 py-0.5 font-mono text-[10px] font-medium text-blue-300">
                  <Terminal className="h-3 w-3" aria-hidden="true" />
                  Connected
                </span>
              </div>

              <pre className="mt-3.5 font-mono text-[11px] leading-relaxed break-words whitespace-pre-wrap text-slate-300 sm:text-xs">
{`> Agent: Find React + Tailwind motion kits
  ↳ search_libraries({ framework: "React", category: "animation" })
  ✓ Motion, Animate UI, Magic UI, React Bits

> Agent: Compare & load accessibility skill
  ↳ compare_libraries({ slugs: ["motion", "magic-ui"] })
  ↳ get_design_skill({ slug: "accessibility" })
  ✓ Ready to scaffold with SKILL.md rules`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
