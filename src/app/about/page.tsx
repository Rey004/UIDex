import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Coffee,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how uidex combines UI libraries, Agent Design Skills (SKILL.md), and a public MCP server into one AI-ready frontend toolkit.",
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "UI Discovery & Comparison",
    description:
      "Search component kits, headless primitives, motion engines, and styling tools by real technical traits—and compare stacks side-by-side.",
  },
  {
    icon: Sparkles,
    title: "Reusable Agent Design Skills",
    description:
      "Browse open SKILL.md instruction packs for dashboards, typography, forms, and accessibility that AI coding agents can apply immediately.",
  },
  {
    icon: Layers,
    title: "Zero-Setup Public MCP",
    description:
      "Connect Cursor, Claude Code, Claude Desktop, or VS Code straight to uidex over Streamable HTTP so your AI tools query live catalog data.",
  },
  {
    icon: ShieldCheck,
    title: "Independent & Owner-Friendly",
    description:
      "uidex is an independent UI toolkit. Library maintainers can request listing updates, metadata corrections, or removal at any time.",
  },
];

const ECOSYSTEM_MARKS = [
  { name: "shadcn/ui", src: "/logos/shadcn-ui.svg" },
  { name: "Radix", src: "/logos/radix-ui.svg" },
  { name: "Motion", src: "/logos/motion.svg" },
  { name: "Lucide", src: "/logos/lucide-icons.svg" },
  { name: "Mantine", src: "/logos/mantine.svg" },
  { name: "Tailwind", src: "/logos/tailwind-css.svg" },
  { name: "Three.js", src: "/logos/three-js.svg" },
  { name: "TanStack", src: "/logos/tanstack-table.svg" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Editorial Hero Card with uidex Logo */}
      <div className="bg-atlas-grid-blue relative overflow-hidden rounded-3xl border border-blue-200/80 p-7 sm:p-10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-white p-3 shadow-sm">
            <Image
              src="/brand/uidex-logo.webp"
              alt="uidex logo"
              width={64}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-blue-700 uppercase">
              About uidex
            </span>
            <h1 className="font-pixel mt-1.5 text-3xl text-slate-950 sm:text-5xl">
              Your UI discovery toolkit for builders &amp; AI agents
            </h1>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          uidex evolved beyond a static UI list into a three-layer frontend
          toolkit: explore structured UI libraries, equip coding agents with
          reusable <code className="font-mono text-sm">SKILL.md</code> Design
          Skills, and query everything directly inside Cursor, Claude, or VS
          Code via UIDEX MCP.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              01 · UI Libraries
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Compare frameworks, styling engines, and official docs across the ecosystem
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              02 · Design Skills
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Open SKILL.md UI/UX rules ready to copy, download, or bundle
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              03 · UIDEX MCP
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Free public Streamable HTTP endpoint built for AI coding workflows
            </p>
          </div>
        </div>
      </div>

      {/* Dark-Theme Visual Ecosystem Mosaic */}
      <div className="mt-8 overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1220] p-6 text-white sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-blue-400 uppercase">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Why uidex Exists
            </span>
            <h2 className="font-pixel mt-2 text-2xl text-white sm:text-3xl">
              Built for builders who care about interface quality
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Modern frontend development spans headless primitives, utility
              engines, physics-based animation libraries, and icon systems.
              Instead of relying on outdated static lists, uidex indexes live
              metadata and organizes every library by real technical traits.
            </p>
            <div className="mt-5 flex items-center gap-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Bookmark className="h-3.5 w-3.5 text-blue-400" />
                Instant local saving
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-blue-400" />
                Underrated gem discovery
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 lg:col-span-6">
            {ECOSYSTEM_MARKS.map((mark) => (
              <div
                key={mark.name}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 transition-colors hover:border-blue-500/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-1.5">
                  <Image
                    src={mark.src}
                    alt={`${mark.name} mark`}
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="truncate font-mono text-[10px] text-slate-300">
                  {mark.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Principles Grid */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {PRINCIPLES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-slate-950">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Curation & Next Steps */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="font-pixel text-2xl text-slate-950">
          How Curation Works
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Community suggestions and creator submissions are reviewed manually
          before publishing to ensure accurate technical tags, clean metadata,
          and zero duplicate listings. Bookmarks and recently viewed history are
          stored locally in your browser so you can organize resources without
          creating an account.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <span>Browse the Directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/submit"
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:border-blue-400 hover:text-blue-700"
          >
            Submit a Library
          </Link>
          <Link
            href="/owners"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            For Library Owners
          </Link>
          <a
            href="https://buymeacoffee.com/revanshu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-blue-500 hover:bg-slate-900"
          >
            <Coffee className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span>Buy Me a Coffee</span>
          </a>
        </div>
      </div>
    </div>
  );
}
