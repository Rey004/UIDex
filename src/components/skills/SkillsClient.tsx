"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Cpu,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  SKILL_CATEGORIES,
  SKILL_COMPATIBILITY_TOOLS,
  type DesignSkillRecord,
} from "@/lib/types/skill";
import { SkillCard } from "@/components/skills/SkillCard";
import { DirectorySponsorSlots } from "@/components/home/SponsorSlots";

interface SkillsClientProps {
  initialSkills: DesignSkillRecord[];
  initialTotal: number;
  initialPage?: number;
  availableTags?: string[];
}

export function SkillsClient({
  initialSkills,
  initialTotal,
  initialPage = 1,
  availableTags = [],
}: SkillsClientProps) {
  const [qInput, setQInput] = useState("");
  const [category, setCategory] = useState("all");
  const [compatibility, setCompatibility] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [sort, setSort] = useState<"alpha" | "category" | "version">("alpha");
  const [items, setItems] = useState<DesignSkillRecord[]>(initialSkills);
  const [total, setTotal] = useState(initialTotal);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const didMountRef = useRef(false);

  const allTags =
    availableTags.length > 0
      ? availableTags
      : Array.from(new Set(items.flatMap((s) => s.tags))).sort((a, b) =>
          a.localeCompare(b)
        );

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      const sp = new URLSearchParams();
      sp.set("page", "1");
      sp.set("limit", "30");
      if (qInput.trim()) sp.set("q", qInput.trim());
      if (category !== "all") sp.set("category", category);
      if (compatibility !== "all") sp.set("compatibility", compatibility);
      if (selectedTag !== "all") sp.set("tags", selectedTag);
      sp.set("sort", sort);

      setLoading(true);
      try {
        const res = await fetch(`/api/skills?${sp.toString()}`);
        if (res.ok && !cancelled) {
          const data = await res.json();
          setItems(data.items ?? []);
          setTotal(data.total ?? 0);
          setCurrentPage(1);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [qInput, category, compatibility, selectedTag, sort]);

  const handleLoadMore = async () => {
    if (loadingMore || items.length >= total) return;
    const nextPage = currentPage + 1;
    const sp = new URLSearchParams();
    sp.set("page", String(nextPage));
    sp.set("limit", "30");
    if (qInput.trim()) sp.set("q", qInput.trim());
    if (category !== "all") sp.set("category", category);
    if (compatibility !== "all") sp.set("compatibility", compatibility);
    if (selectedTag !== "all") sp.set("tags", selectedTag);
    sp.set("sort", sort);

    setLoadingMore(true);
    try {
      const res = await fetch(`/api/skills?${sp.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const incoming: DesignSkillRecord[] = data.items ?? [];
        setItems((prev) => {
          const seen = new Set(prev.map((s) => s.id));
          return [...prev, ...incoming.filter((s) => !seen.has(s.id))];
        });
        setTotal(data.total ?? total);
        setCurrentPage(nextPage);
      }
    } finally {
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (!mobileControlsOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileControlsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileControlsOpen]);

  const activeFilterCount =
    (qInput.trim() ? 1 : 0) +
    (category !== "all" ? 1 : 0) +
    (compatibility !== "all" ? 1 : 0) +
    (selectedTag !== "all" ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const resetAll = () => {
    setQInput("");
    setCategory("all");
    setCompatibility("all");
    setSelectedTag("all");
    setSort("alpha");
  };

  const renderControlsFields = (idPrefix: string) => (
    <div className="mt-4 space-y-4 sm:space-y-5">
      {/* Search */}
      <div>
        <label
          htmlFor={`${idPrefix}-skill-search`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Search
        </label>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMobileControlsOpen(false);
          }}
          className="relative mt-1.5"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-skill-search`}
            type="search"
            enterKeyHint="search"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            placeholder="Topic, tag, tool..."
            className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {qInput && (
            <button
              type="button"
              aria-label="Clear skill search"
              onClick={() => setQInput("")}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>
      </div>

      {/* Sort By */}
      <div>
        <label
          htmlFor={`${idPrefix}-skill-sort`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Sort By
        </label>
        <div className="relative mt-1.5">
          <ArrowUpDown
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <select
            id={`${idPrefix}-skill-sort`}
            value={sort}
            onChange={(e) =>
              setSort(e.target.value as "alpha" | "category" | "version")
            }
            className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2 pr-3 pl-8 text-sm font-medium text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
          >
            <option value="alpha">Alphabetical (A–Z)</option>
            <option value="category">By Category</option>
            <option value="version">Latest Version</option>
          </select>
        </div>
      </div>

      {/* Categories (compact 2-column grid matching Explore) */}
      <div>
        <div className="flex items-center justify-between">
          <span className="block font-mono text-[11px] font-semibold text-slate-500 uppercase">
            Category
          </span>
          {category !== "all" && (
            <button
              type="button"
              onClick={() => setCategory("all")}
              className="text-[11px] font-medium text-blue-600 hover:text-blue-700"
            >
              All
            </button>
          )}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() =>
                setCategory((prev) => (prev === cat.slug ? "all" : cat.slug))
              }
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors ${
                category === cat.slug
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200/80 bg-[#FAFBFD] text-slate-700 hover:border-blue-300 hover:bg-blue-50/50"
              }`}
            >
              <span className="font-mono text-xs">{cat.symbol}</span>
              <span className="truncate">{cat.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Client Compatibility */}
      <div>
        <label
          htmlFor={`${idPrefix}-skill-tool`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          AI Coding Tool
        </label>
        <select
          id={`${idPrefix}-skill-tool`}
          value={compatibility}
          onChange={(e) => setCompatibility(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
        >
          <option value="all">All AI Tools</option>
          {SKILL_COMPATIBILITY_TOOLS.map((tool) => (
            <option key={tool} value={tool}>
              {tool}
            </option>
          ))}
        </select>
      </div>

      {/* Tag */}
      <div>
        <label
          htmlFor={`${idPrefix}-skill-tag`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Tag
        </label>
        <select
          id={`${idPrefix}-skill-tag`}
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
        >
          <option value="all">All Tags</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              #{tag}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Centered Header matching Library Directory */}
      <div className="flex flex-col items-center justify-center gap-3 border-b border-slate-200 pb-6 text-center">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
            GitHub-Hosted Agent Skills · SKILL.md
          </span>
          <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
            Explore Design Skills
          </h1>
          <p className="mx-auto mt-1 max-w-xl text-sm text-slate-600">
            Filter reusable UI/UX instruction packs by discipline, tool
            compatibility, and tags—copy, download, or fetch via MCP.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800">
            {items.length} / {total}{" "}
            {total === 1 ? "skill" : "skills"}
          </span>
          <Link
            href="/mcp"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B1220] px-3 py-1.5 font-mono text-xs font-medium text-blue-300 transition-colors hover:border-blue-500 hover:text-white"
          >
            <Cpu className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>MCP Ready</span>
          </Link>
          <a
            href="https://github.com/Rey004/UIDex/tree/main/content/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
          >
            <span>GitHub Source</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Search Pill synced with Controls popup */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          role="search"
          aria-label="Search design skills"
          className="relative mt-2 w-full max-w-sm lg:hidden"
        >
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            enterKeyHint="search"
            value={qInput}
            onChange={(e) => setQInput(e.target.value)}
            placeholder="Search skills, categories, tags..."
            className="w-full rounded-full border border-slate-200/95 bg-white py-1.5 pr-8 pl-8.5 text-xs text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-blue-400 focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {qInput && (
            <button
              type="button"
              aria-label="Clear skill search"
              onClick={() => setQInput("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>
      </div>

      <DirectorySponsorSlots variant="skills" />

      {/* Main Layout: Smoothly Collapsible Sticky Desktop Sidebar + Results Grid */}
      <div className="mt-6 flex flex-col items-start gap-6 lg:flex-row">
        {!sidebarOpen && (
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Expand sidebar"
              title="Expand controls sidebar"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-700"
            >
              <PanelLeftOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
            </button>
          </div>
        )}

        <aside
          aria-label="Design skill filters"
          aria-hidden={!sidebarOpen}
          className={`hidden shrink-0 overflow-hidden rounded-2xl border bg-white shadow-2xs transition-all duration-300 ease-out lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto ${
            sidebarOpen
              ? "w-72 border-slate-200/90 p-4 opacity-100"
              : "pointer-events-none w-0 border-transparent p-0 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-900 uppercase">
              <SlidersHorizontal
                className="h-3.5 w-3.5 text-blue-600"
                aria-hidden="true"
              />
              Controls
            </span>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  Reset
                </button>
              )}
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-blue-300 hover:text-blue-600"
              >
                <PanelLeftClose className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {renderControlsFields("desktop")}
        </aside>

        {/* Results Column */}
        <div className="w-full min-w-0 flex-1">
          {loading ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : items.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {items.map((skill) => (
                <SkillCard key={skill.id} skill={skill} compactMobile />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <p className="font-pixel text-xl text-slate-900">
                No matching design skills found
              </p>
              <p className="mt-1.5 text-sm text-slate-500">
                Try loosening one of your filters or search with a broader
                keyword.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}

          {items.length < total && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                disabled={loadingMore}
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-600 disabled:opacity-60"
              >
                <span>
                  {loadingMore ? "Loading..." : "Load More Skills"}
                </span>
                <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-xs">
                  +{Math.min(30, total - items.length)}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom-Right Controls Backdrop + Theme Popup + Trigger */}
      <div
        aria-hidden="true"
        onClick={() => setMobileControlsOpen(false)}
        className={`fixed inset-0 z-20 bg-slate-950/20 backdrop-blur-[1px] lg:hidden ${
          mobileControlsOpen
            ? "pointer-events-auto visible opacity-100 [transition:opacity_240ms_ease-out,visibility_0s_linear_0s]"
            : "pointer-events-none invisible opacity-0 [transition:opacity_200ms_ease-in,visibility_0s_linear_200ms]"
        }`}
      />

      <div
        id="skills-mobile-controls-popup"
        role="dialog"
        aria-modal="false"
        aria-label="Design skill filter controls"
        aria-hidden={!mobileControlsOpen}
        className={`fixed right-4 bottom-[74px] z-30 max-h-[70dvh] w-[min(calc(100vw-2rem),360px)] origin-bottom-right overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_20px_50px_-12px_rgba(11,18,32,0.38),4px_4px_0_0_rgba(37,99,235,0.85)] lg:hidden ${
          mobileControlsOpen
            ? "pointer-events-auto visible translate-y-0 scale-100 opacity-100 [transition:opacity_260ms_cubic-bezier(0.22,1,0.36,1),transform_260ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0s]"
            : "pointer-events-none invisible translate-y-3 scale-95 opacity-0 [transition:opacity_200ms_ease-in,transform_200ms_ease-in,visibility_0s_linear_200ms]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-slate-900 uppercase">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-blue-600" />
            Controls
          </span>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileControlsOpen(false)}
              aria-label="Close skill filters"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-[#FAFBFD] text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {renderControlsFields("mobile")}
      </div>

      <button
        type="button"
        onClick={() => setMobileControlsOpen((prev) => !prev)}
        aria-expanded={mobileControlsOpen}
        aria-controls="skills-mobile-controls-popup"
        aria-label={
          mobileControlsOpen ? "Close skill controls" : "Open skill controls"
        }
        className={`fixed right-4 bottom-5 z-30 inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95 lg:hidden ${
          mobileControlsOpen
            ? "border-blue-500 bg-blue-600 text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.55)]"
            : "border-slate-800 bg-[#0B1220] text-white shadow-[4px_4px_0_0_rgba(37,99,235,0.9)] hover:border-blue-500"
        }`}
      >
        {mobileControlsOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <SlidersHorizontal
            className="h-4 w-4 text-blue-400"
            aria-hidden="true"
          />
        )}
        <span className="font-pixel text-base leading-none tracking-wide">
          Controls
        </span>
        {activeFilterCount > 0 && (
          <span
            className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold ${
              mobileControlsOpen
                ? "bg-white/20 text-white"
                : "bg-blue-600 text-white"
            }`}
          >
            {activeFilterCount}
          </span>
        )}
      </button>
    </div>
  );
}
