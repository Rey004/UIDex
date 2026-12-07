import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about uidex's mission to make UI library, design system, and frontend resource discovery calm, structured, and immediate.",
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Discovery First",
    description:
      "Every page is built to help designers and frontend engineers find the right toolkit quickly—without bloated marketing funnels or cluttered ad feeds.",
  },
  {
    icon: Layers,
    title: "Structured Technical Metadata",
    description:
      "Libraries are categorized by discipline, supported frameworks, styling engines, and pricing models so you can compare ecosystems accurately.",
  },
  {
    icon: Sparkles,
    title: "Signal-Driven Popularity",
    description:
      "Popular rankings reflect genuine community visits and bookmark saves rather than arbitrary editorial scores.",
  },
  {
    icon: ShieldCheck,
    title: "Independent & Owner-Friendly",
    description:
      "uidex is an independent directory. Library maintainers can request listing updates, metadata corrections, or removal at any time.",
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
              One digital index for frontend UI craft
            </h1>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Frontend teams spend hours jumping between GitHub repositories, blog
          lists, and social bookmarks trying to evaluate component kits, motion
          engines, and icon libraries. uidex brings the world&apos;s best UI
          resources together in one curated, minimal, searchable directory.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              Curated Taxonomy
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              8 disciplines across React, Vue, Svelte, Solid &amp; vanilla JS
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              Local-First Bookmarks
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Save libraries &amp; revisit history with zero mandatory sign-up
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200/70 bg-white/85 p-4">
            <span className="font-mono text-[11px] font-semibold text-blue-700 uppercase">
              Verified Metadata
            </span>
            <p className="mt-1 text-sm font-medium text-slate-900">
              Official docs, GitHub links, pricing &amp; styling engines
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
        </div>
      </div>
    </div>
  );
}
