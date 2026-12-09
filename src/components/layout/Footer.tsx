import Link from "next/link";
import { Coffee } from "lucide-react";
import { BrandLogoMark } from "@/components/layout/BrandLogoMark";
import { CATEGORIES } from "@/lib/types/library";

export function Footer() {
  const featuredCategories = CATEGORIES.slice(0, 5);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Independence Notice */}
          <div className="md:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <BrandLogoMark className="h-9 w-9" />
              <span className="font-pixel text-xl text-slate-950">uidex</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              An AI-ready UI discovery toolkit bringing together UI component
              libraries, reusable Agent Design Skills (SKILL.md), and a public
              MCP server for modern workflows.
            </p>
            <p className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-500">
              uidex is an independent discovery &amp; AI-tooling platform.
              Listings and links do not imply official affiliation, endorsement,
              or sponsorship with referenced projects.
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Browse Directory
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/explore" className="hover:text-blue-600">
                  All UI Libraries
                </Link>
              </li>
              {featuredCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/explore?category=${cat.slug}`}
                    className="hover:text-blue-600"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
              Platform
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-blue-600">
                  Design Skills
                </Link>
              </li>
              <li>
                <Link href="/mcp" className="hover:text-blue-600">
                  UIDEX MCP
                </Link>
              </li>
              <li>
                <Link href="/bookmarks" className="hover:text-blue-600">
                  Bookmarks
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-600">
                  About
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-blue-600">
                  Submit a Library
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://buymeacoffee.com/revanshu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:text-blue-700"
                >
                  <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Buy Me a Coffee</span>
                </a>
              </li>
            </ul>
          </div>

          {/* For Library Owners & Legal */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase">
              For Library Owners
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Maintain a listed project? Request metadata corrections, brand
              updates, or immediate listing removal.
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link
                  href="/owners?action=update"
                  className="font-medium text-blue-700 hover:text-blue-800"
                >
                  Request Listing Update →
                </Link>
              </li>
              <li>
                <Link
                  href="/owners?action=remove"
                  className="hover:text-blue-600"
                >
                  Request Listing Removal
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/privacy" className="text-xs text-slate-500 hover:text-slate-800">
                  Privacy Policy
                </Link>
                <span className="mx-2 text-slate-300">·</span>
                <Link href="/terms" className="text-xs text-slate-500 hover:text-slate-800">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 uidex. Open UI libraries, Design Skills &amp; MCP toolkit.</p>
          <p className="font-mono text-[11px] text-slate-400">
            UI Libraries · SKILL.md · Public MCP
          </p>
        </div>

        {/* Big dark editorial uidex wordmark with surrounding theme pixels */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden border-t border-slate-100 pt-16 pb-6 text-center select-none"
        >
          {/* Left-margin scattered pixels (clear of center text) */}
          <span className="absolute top-3 left-[2%] h-2.5 w-2.5 rounded-[2px] bg-blue-300" />
          <span className="absolute top-9 left-[7%] h-3.5 w-3.5 rounded-[2px] bg-blue-600" />
          <span className="absolute top-20 left-[3%] h-2 w-2 rounded-[1px] bg-[#0B1220]" />
          <span className="absolute top-32 left-[9%] h-3 w-3 rounded-[2px] bg-blue-400" />
          <span className="absolute bottom-8 left-[2%] h-4 w-4 rounded-[2px] bg-[#0B1220]" />
          <span className="absolute bottom-16 left-[11%] h-2 w-2 rounded-[1px] bg-blue-500" />
          <span className="absolute bottom-4 left-[8%] h-2.5 w-2.5 rounded-[2px] bg-blue-200" />

          {/* Top-band subtle pixels (above wordmark) */}
          <span className="absolute top-3 left-[23%] h-2 w-2 rounded-[1px] bg-blue-500" />
          <span className="absolute top-6 left-[37%] h-2.5 w-2.5 rounded-[2px] bg-blue-200" />
          <span className="absolute top-2 left-[53%] h-2 w-2 rounded-[1px] bg-[#0B1220]" />
          <span className="absolute top-5 right-[27%] h-2.5 w-2.5 rounded-[2px] bg-blue-400" />

          {/* Right-margin scattered pixels (clear of center text) */}
          <span className="absolute top-4 right-[4%] h-3 w-3 rounded-[2px] bg-blue-600" />
          <span className="absolute top-14 right-[10%] h-2 w-2 rounded-[1px] bg-[#0B1220]" />
          <span className="absolute top-24 right-[3%] h-2.5 w-2.5 rounded-[2px] bg-blue-300" />
          <span className="absolute top-36 right-[8%] h-3.5 w-3.5 rounded-[2px] bg-blue-500" />
          <span className="absolute bottom-10 right-[3%] h-4 w-4 rounded-[2px] bg-[#0B1220]" />
          <span className="absolute bottom-20 right-[11%] h-2 w-2 rounded-[1px] bg-blue-400" />
          <span className="absolute bottom-4 right-[9%] h-2.5 w-2.5 rounded-[2px] bg-blue-600" />

          <span className="font-pixel relative z-10 inline-block text-[clamp(5rem,20vw,15rem)] leading-[0.82] tracking-tight text-[#0B1220]">
            uidex
          </span>
        </div>
      </div>
    </footer>
  );
}
