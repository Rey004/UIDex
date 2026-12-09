"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Bookmark, Coffee, Plus, Star } from "lucide-react";
import { BrandLogoMark } from "@/components/layout/BrandLogoMark";
import { ScrollGlobeProgress } from "@/components/layout/ScrollGlobeProgress";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

const NAV_ITEMS = [
  {
    href: "/explore",
    label: "Libraries",
    symbol: "⊞",
    description: "Filter the full curated UI library directory",
  },
  {
    href: "/skills",
    label: "Design Skills",
    symbol: "◈",
    description: "Reusable SKILL.md packs for AI coding agents",
  },
  {
    href: "/mcp",
    label: "MCP",
    symbol: "⇝",
    description: "Connect Cursor, Claude & VS Code to UIDEX",
  },
  {
    href: "/bookmarks",
    label: "Bookmarks",
    symbol: "✦",
    description: "Saved kits & recently viewed history",
    showCount: true,
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { bookmarks, skillBookmarks, hydrated } = useUserLibrary();
  const [menuOpenedPath, setMenuOpenedPath] = useState<string | null>(null);
  const mobileOpen = menuOpenedPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const bookmarkCount = hydrated ? bookmarks.length + skillBookmarks.length : 0;
  const activeHref =
    NAV_ITEMS.find(
      (item) =>
        pathname === item.href ||
        (item.href !== "/" && pathname.startsWith(item.href))
    )?.href ?? null;

  useEffect(() => {
    const updatePill = () => {
      if (!activeHref) {
        setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }
      const el = itemRefs.current[activeHref];
      if (!el) return;
      setPillStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill);
    return () => window.removeEventListener("resize", updatePill);
  }, [activeHref, bookmarkCount]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpenedPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-transparent">
        {/* Smoothly fading glassmorphic backdrop layer only after scrolling past hero top */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-[84px] [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] transition-all duration-300 ${
            scrolled && !mobileOpen
              ? "bg-gradient-to-b from-white/35 via-white/15 to-transparent opacity-100 backdrop-blur-md backdrop-saturate-150"
              : "bg-transparent opacity-0"
          }`}
        />
        <div className="relative z-20 mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpenedPath(null)}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <BrandLogoMark className="h-10 w-10 sm:h-11 sm:w-11" />
          <span className="font-pixel text-[30px] leading-none font-semibold tracking-tight text-slate-950 sm:text-[36px]">
            uidex
          </span>
        </Link>

        {/* Center: Black Pill Navigation with Sliding Active Indicator */}
        <nav
          aria-label="Primary"
          className="relative hidden items-center gap-1 rounded-2xl border border-slate-800 bg-[#0B1220] p-1 shadow-[0_6px_18px_-8px_rgba(11,18,32,0.5)] md:flex"
        >
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${pillStyle.left - 4}px)`,
              width: `${pillStyle.width}px`,
            }}
            className={`pointer-events-none absolute top-1 bottom-1 left-1 rounded-xl bg-blue-600 shadow-xs transition-all duration-300 ease-out ${
              pillStyle.visible ? "opacity-100" : "opacity-0"
            }`}
          />
          {NAV_ITEMS.map((item) => {
            const active = activeHref === item.href;
            return (
              <Link
                key={item.href}
                ref={(el) => {
                  itemRefs.current[item.href] = el;
                }}
                href={item.href}
                className={`relative z-10 flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.showCount && (
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{item.label}</span>
                {item.showCount && bookmarkCount > 0 && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] leading-none ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-blue-600/30 text-blue-300"
                    }`}
                  >
                    {bookmarkCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Scroll Globe Visualizer + Mobile Coffee & Bookmark Icons + Desktop Support & GitHub Star + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <ScrollGlobeProgress />
          <a
            href="https://buymeacoffee.com/revanshu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buy me a coffee"
            title="Support uidex on Buy Me a Coffee"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#0B1220] text-blue-400 shadow-xs transition-all duration-200 hover:border-blue-500/70 hover:bg-slate-900 hover:text-blue-300 active:scale-95 md:hidden"
          >
            <Coffee className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/bookmarks"
            onClick={() => setMenuOpenedPath(null)}
            aria-label={`Saved bookmarks (${bookmarkCount})`}
            className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border shadow-xs transition-all duration-200 active:scale-95 md:hidden ${
              pathname.startsWith("/bookmarks")
                ? "border-blue-500 bg-blue-600 text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)]"
                : "border-slate-800 bg-[#0B1220] text-white hover:border-blue-500/70 hover:bg-slate-900"
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${
                pathname.startsWith("/bookmarks") ? "fill-white" : ""
              }`}
              aria-hidden="true"
            />
            {bookmarkCount > 0 && (
              <span
                className={`absolute -top-1.5 -right-1.5 inline-flex min-w-[18px] items-center justify-center rounded-md px-1 py-0.5 font-mono text-[10px] leading-none font-bold shadow-xs ${
                  pathname.startsWith("/bookmarks")
                    ? "bg-white text-blue-700"
                    : "bg-blue-600 text-white"
                }`}
              >
                {bookmarkCount > 99 ? "99+" : bookmarkCount}
              </span>
            )}
          </Link>
          <a
            href="https://buymeacoffee.com/revanshu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buy me a coffee"
            title="Support uidex on Buy Me a Coffee"
            className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-2.5 py-2 text-sm font-medium text-white shadow-xs transition-all hover:border-blue-500/70 hover:bg-slate-900 md:inline-flex lg:px-3"
          >
            <Coffee className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <span className="hidden lg:inline xl:hidden">Coffee</span>
            <span className="hidden xl:inline">Buy me a coffee</span>
          </a>
          <a
            href="https://github.com/Rey004/UIDex"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-3.5 py-2 text-sm font-medium text-white shadow-xs transition-all hover:border-blue-500/70 hover:bg-slate-900 md:inline-flex"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-current text-white"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
            <span>Star</span>
            <Star className="h-3.5 w-3.5 fill-blue-400 text-blue-400" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() =>
              setMenuOpenedPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="uidex-mobile-menu"
            className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-xl border shadow-xs transition-all duration-200 active:scale-95 md:hidden ${
              mobileOpen
                ? "border-blue-500 bg-blue-600 text-white shadow-[0_6px_16px_-4px_rgba(37,99,235,0.5)]"
                : "border-slate-800 bg-[#0B1220] text-white hover:border-blue-500/70 hover:bg-slate-900"
            }`}
          >
            {/* uidex pixel-stepped hamburger icon morphing smoothly to X */}
            <span
              aria-hidden="true"
              className="relative flex h-4 w-[18px] flex-col items-end justify-between"
            >
              <span
                className={`flex items-center gap-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen
                    ? "w-[18px] translate-y-[7px] rotate-45"
                    : "w-[18px]"
                }`}
              >
                <span className="h-[2px] flex-1 rounded-[1px] bg-white" />
                <span
                  className={`h-[2px] w-[3px] rounded-[1px] transition-colors duration-200 ${
                    mobileOpen ? "bg-white" : "bg-blue-400"
                  }`}
                />
              </span>
              <span
                className={`flex items-center gap-[2px] transition-all duration-250 ease-out ${
                  mobileOpen
                    ? "w-0 scale-x-0 opacity-0"
                    : "w-[13px] opacity-100"
                }`}
              >
                <span className="h-[2px] w-[3px] rounded-[1px] bg-blue-400" />
                <span className="h-[2px] flex-1 rounded-[1px] bg-white/90" />
              </span>
              <span
                className={`flex items-center gap-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileOpen
                    ? "w-[18px] -translate-y-[7px] -rotate-45"
                    : "w-[16px]"
                }`}
              >
                <span className="h-[2px] flex-1 rounded-[1px] bg-white" />
                <span
                  className={`h-[2px] w-[2px] rounded-[1px] transition-colors duration-200 ${
                    mobileOpen ? "bg-white" : "bg-blue-300"
                  }`}
                />
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu in uidex Theme */}
      <div
        id="uidex-mobile-menu"
        aria-hidden={!mobileOpen}
        className={`bg-atlas-grid fixed inset-0 z-10 flex flex-col justify-between overflow-y-auto px-5 pt-24 pb-8 md:hidden ${
          mobileOpen
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100 [transition:opacity_320ms_cubic-bezier(0.22,1,0.36,1),transform_320ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0s]"
            : "pointer-events-none invisible -translate-y-3 scale-[0.985] opacity-0 [transition:opacity_260ms_ease-in,transform_260ms_ease-in,visibility_0s_linear_260ms]"
        }`}
      >
        {/* Subtle Cobalt Ambient Glow matching uidex hero & loader */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-12 mx-auto h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-lg">
          <div className="mb-4 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-blue-600 uppercase">
              <span className="h-1.5 w-1.5 rounded-[1px] bg-blue-600" />
              Directory Menu
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              ESC TO CLOSE
            </span>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {NAV_ITEMS.filter((item) => item.href !== "/bookmarks").map((item, idx) => {
              const active = activeHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMenuOpenedPath(null)}
                  style={{
                    transitionDelay: mobileOpen ? `${60 + idx * 55}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 transition-all duration-300 ease-out ${
                    mobileOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  } ${
                    active
                      ? "border-[#0B1220] bg-[#0B1220] text-white shadow-[4px_4px_0_0_rgba(37,99,235,0.85)]"
                      : "border-slate-200/90 bg-white/95 text-slate-950 shadow-xs hover:border-blue-300"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-base ${
                        active
                          ? "border-blue-500/50 bg-blue-600 text-white"
                          : "border-blue-200/80 bg-blue-50 text-blue-600"
                      }`}
                    >
                      {item.symbol}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-pixel text-2xl leading-none tracking-tight">
                          {item.label}
                        </span>
                        {item.showCount && bookmarkCount > 0 && (
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[11px] leading-none font-semibold ${
                              active
                                ? "bg-blue-500/30 text-blue-200"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {bookmarkCount}
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-1 truncate text-xs ${
                          active ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      active ? "text-blue-400" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions inside Full-Screen Mobile Drawer */}
        <div
          style={{ transitionDelay: mobileOpen ? "220ms" : "0ms" }}
          className={`relative z-10 mx-auto mt-8 w-full max-w-lg border-t border-slate-200/80 pt-5 transition-all duration-300 ease-out ${
            mobileOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2.5">
            <Link
              href="/submit"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMenuOpenedPath(null)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] transition-colors hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Submit a Library</span>
            </Link>

            <a
              href="https://buymeacoffee.com/revanshu"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-blue-50/90 px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-100"
            >
              <Coffee className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>Buy Me a Coffee</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/Rey004/UIDex"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-[#0B1220] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-900"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current text-white"
                aria-hidden="true"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span>Star on GitHub</span>
              <Star
                className="h-3.5 w-3.5 fill-blue-400 text-blue-400"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-4 flex items-center justify-center gap-5 font-mono text-xs text-slate-500">
            <Link
              href="/about"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMenuOpenedPath(null)}
              className="hover:text-blue-600"
            >
              About
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <Link
              href="/owners"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMenuOpenedPath(null)}
              className="hover:text-blue-600"
            >
              For Owners
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <Link
              href="/contact"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMenuOpenedPath(null)}
              className="hover:text-blue-600"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </header>
    {pathname !== "/" && <div aria-hidden="true" className="h-[70px]" />}
    </>
  );
}
