"use client";

import React, { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  PanelLeftClose,
  PanelLeftOpen,
  GitCompare,
} from "lucide-react";
import {
  CATEGORIES,
  FRAMEWORKS,
  PRICING_OPTIONS,
  STYLING_OPTIONS,
  type LibraryRecord,
} from "@/lib/types/library";
import { LibraryCard } from "@/components/library/LibraryCard";
import { CompareLibrariesModal } from "@/components/explore/CompareLibrariesModal";
import { DirectorySponsorSlots } from "@/components/home/SponsorSlots";

interface ExploreClientProps {
  initialItems: LibraryRecord[];
  initialTotal: number;
  initialPage: number;
  initialTotalPages: number;
  initialFilters: {
    q: string;
    category: string;
    framework: string;
    styling: string;
    pricing: string;
    sort: "recent" | "popular" | "alpha";
  };
}

export function ExploreClient({
  initialItems,
  initialTotal,
  initialPage,
  initialTotalPages,
  initialFilters,
}: ExploreClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const qParam = searchParams.get("q") ?? initialFilters.q;
  const category = searchParams.get("category") ?? initialFilters.category;
  const framework = searchParams.get("framework") ?? initialFilters.framework;
  const styling = searchParams.get("styling") ?? initialFilters.styling;
  const pricing = searchParams.get("pricing") ?? initialFilters.pricing;
  const rawSort = searchParams.get("sort") ?? initialFilters.sort;
  const sort: "recent" | "popular" | "alpha" =
    rawSort === "popular" || rawSort === "alpha" || rawSort === "recent"
      ? rawSort
      : "recent";
  const page =
    Number.parseInt(searchParams.get("page") ?? String(initialPage), 10) || 1;

  const [qInput, setQInput] = useState(qParam);
  const [prevQParam, setPrevQParam] = useState(qParam);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [items, setItems] = useState<LibraryRecord[]>(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  if (qParam !== prevQParam) {
    setPrevQParam(qParam);
    setQInput(qParam);
  }

  const queryKey = searchParams.toString();

  useEffect(() => {
    let cancelled = false;
    const sp = new URLSearchParams(queryKey);
    sp.set("limit", "30");
    sp.set("page", "1");

    const run = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/libraries?${sp.toString()}`);
        if (res.ok && !cancelled) {
          const data = await res.json();
          setItems(data.items ?? []);
          setTotal(data.total ?? 0);
          setCurrentPage(1);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [queryKey]);

  const handleLoadMore = async () => {
    if (loadingMore || items.length >= total) return;
    const nextPage = currentPage + 1;
    const sp = new URLSearchParams(queryKey);
    sp.set("limit", "30");
    sp.set("page", String(nextPage));

    setLoadingMore(true);
    try {
      const res = await fetch(`/api/libraries?${sp.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const incoming: LibraryRecord[] = data.items ?? [];
        setItems((prev) => {
          const seen = new Set(prev.map((item) => item.id));
          return [...prev, ...incoming.filter((item) => !seen.has(item.id))];
        });
        setTotal(data.total ?? total);
        setCurrentPage(nextPage);
      }
    } finally {
      setLoadingMore(false);
    }
  };

  const applyParams = useCallback(
    (
      patch: Partial<{
        q: string;
        category: string;
        framework: string;
        styling: string;
        pricing: string;
        sort: "recent" | "popular" | "alpha";
        page: number;
      }>
    ) => {
      const next = {
        q: qParam,
        category,
        framework,
        styling,
        pricing,
        sort,
        page: 1,
        ...patch,
      };
      const sp = new URLSearchParams();
      if (next.q.trim()) sp.set("q", next.q.trim());
      if (next.category !== "all") sp.set("category", next.category);
      if (next.framework !== "all") sp.set("framework", next.framework);
      if (next.styling !== "all") sp.set("styling", next.styling);
      if (next.pricing !== "all") sp.set("pricing", next.pricing);
      if (next.sort !== "recent") sp.set("sort", next.sort);
      if (next.page > 1) sp.set("page", String(next.page));

      const qs = sp.toString();
      startTransition(() => {
        router.replace(qs ? `/explore?${qs}` : "/explore", { scroll: false });
      });
    },
    [qParam, category, framework, styling, pricing, sort, router]
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setQInput(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        applyParams({ q: value, page: 1 });
      }, 240);
    },
    [applyParams]
  );

  const handleSearchSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      applyParams({ q: qInput, page: 1 });
      setMobileControlsOpen(false);
    },
    [applyParams, qInput]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const resetAll = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setQInput("");
    startTransition(() => {
      router.replace("/explore", { scroll: false });
    });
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
    (qParam.trim() ? 1 : 0) +
    (category !== "all" ? 1 : 0) +
    (framework !== "all" ? 1 : 0) +
    (styling !== "all" ? 1 : 0) +
    (pricing !== "all" ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const renderControlsFields = (idPrefix: string) => (
    <div className="mt-4 space-y-4 sm:space-y-5">
      {/* Search */}
      <div>
        <label
          htmlFor={`${idPrefix}-search`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Search
        </label>
        <form onSubmit={handleSearchSubmit} className="relative mt-1.5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-search`}
            type="search"
            enterKeyHint="search"
            value={qInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Name, tag, feature..."
            className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {qInput && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                if (debounceRef.current) clearTimeout(debounceRef.current);
                setQInput("");
                applyParams({ q: "", page: 1 });
              }}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>
      </div>

      {/* Sort */}
      <div>
        <label
          htmlFor={`${idPrefix}-sort`}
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
            id={`${idPrefix}-sort`}
            value={sort}
            onChange={(e) =>
              applyParams({
                sort: e.target.value as "recent" | "popular" | "alpha",
              })
            }
            className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2 pr-3 pl-8 text-sm font-medium text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
          >
            <option value="recent">Recently Added</option>
            <option value="popular">Most Popular</option>
            <option value="alpha">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Categories (compact 2-column grid) */}
      <div>
        <div className="flex items-center justify-between">
          <span className="block font-mono text-[11px] font-semibold text-slate-500 uppercase">
            Category
          </span>
          {category !== "all" && (
            <button
              type="button"
              onClick={() => applyParams({ category: "all" })}
              className="text-[11px] font-medium text-blue-600 hover:text-blue-700"
            >
              All
            </button>
          )}
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() =>
                applyParams({
                  category: category === cat.slug ? "all" : cat.slug,
                })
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

      {/* Framework */}
      <div>
        <label
          htmlFor={`${idPrefix}-framework`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Framework
        </label>
        <select
          id={`${idPrefix}-framework`}
          value={framework}
          onChange={(e) => applyParams({ framework: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
        >
          <option value="all">All Frameworks</option>
          {FRAMEWORKS.map((fw) => (
            <option key={fw} value={fw}>
              {fw}
            </option>
          ))}
        </select>
      </div>

      {/* Styling */}
      <div>
        <label
          htmlFor={`${idPrefix}-styling`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Styling
        </label>
        <select
          id={`${idPrefix}-styling`}
          value={styling}
          onChange={(e) => applyParams({ styling: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
        >
          <option value="all">All Styling</option>
          {STYLING_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Pricing */}
      <div>
        <label
          htmlFor={`${idPrefix}-pricing`}
          className="block font-mono text-[11px] font-semibold text-slate-500 uppercase"
        >
          Pricing
        </label>
        <select
          id={`${idPrefix}-pricing`}
          value={pricing}
          onChange={(e) => applyParams({ pricing: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3 py-2 text-sm text-slate-800 focus:border-blue-400 focus:bg-white focus:outline-none"
        >
          <option value="all">All Pricing</option>
          {PRICING_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-8 sm:py-10">
      {/* Centered Header */}
      <div className="flex flex-col items-center justify-center gap-3 border-b border-slate-200 pb-6 text-center">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
            Complete Directory
          </span>
          <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
            Explore UI Libraries
          </h1>
          <p className="mx-auto mt-1 max-w-xl text-sm text-slate-600">
            Filter curated frontend ecosystems by category, framework, styling,
            and pricing model.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2.5">
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-800">
            {items.length} / {total} {total === 1 ? "library" : "libraries"}
          </span>
          {items.length >= 2 && (
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0B1220] px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:border-blue-500 hover:bg-slate-900"
            >
              <GitCompare className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>Compare</span>
            </button>
          )}
        </div>

        {/* Mobile Search Pill directly synced with Controls popup */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          aria-label="Search directory libraries"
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
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search libraries, frameworks, styling..."
            className="w-full rounded-full border border-slate-200/95 bg-white py-1.5 pr-8 pl-8.5 text-xs text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-blue-400 focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {qInput && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                if (debounceRef.current) clearTimeout(debounceRef.current);
                setQInput("");
                applyParams({ q: "", page: 1 });
              }}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </form>
      </div>

      <DirectorySponsorSlots variant="libraries" />

      {/* Main Layout: Smoothly Collapsible Sticky Desktop Sidebar + Results Grid */}
      <div className="mt-6 flex flex-col items-start gap-6 lg:flex-row">
        {!sidebarOpen && (
          <div className="hidden lg:sticky lg:top-24 lg:block">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Expand sidebar"
              title="Expand filters sidebar"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-blue-300 hover:text-blue-700"
            >
              <PanelLeftOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
            </button>
          </div>
        )}

        <aside
          aria-label="Directory filters"
          aria-hidden={!sidebarOpen}
          className={`hidden shrink-0 overflow-hidden rounded-2xl border bg-white shadow-2xs transition-all duration-300 ease-out lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto ${
            sidebarOpen
              ? "w-72 border-slate-200/90 p-4 opacity-100"
              : "pointer-events-none w-0 border-transparent p-0 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-900 uppercase">
              <SlidersHorizontal className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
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
          {(loading || isPending) && (
            <div
              role="status"
              aria-label="Loading libraries"
              className="mb-4 flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-2.5 text-xs font-medium text-white shadow-xs"
            >
              <span className="grid grid-cols-3 gap-0.5" aria-hidden="true">
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-500" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:120ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-500 [animation-delay:240ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:180ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-white [animation-delay:300ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:420ms]" />
              </span>
              <span className="font-mono text-slate-200">
                Indexing matching libraries...
              </span>
            </div>
          )}

          <div
            className={`transition-opacity duration-150 ${
              loading || isPending ? "opacity-60" : "opacity-100"
            }`}
          >
            {items.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {items.map((lib) => (
                  <LibraryCard key={lib.id} library={lib} compactMobile />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <p className="font-pixel text-xl text-slate-900">
                  No matching UI libraries found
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
          </div>

          {/* Load More + Loading Visualizer */}
          {items.length < total && (
            <div className="mt-10 flex flex-col items-center justify-center gap-3">
              {loadingMore ? (
                <div
                  role="status"
                  aria-label="Loading more libraries"
                  className="inline-flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B1220] px-5 py-3 text-xs font-medium text-white shadow-xs"
                >
                  <span className="grid grid-cols-3 gap-0.5" aria-hidden="true">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-500" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-500 [animation-delay:240ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:180ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-white [animation-delay:300ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-300 [animation-delay:420ms]" />
                  </span>
                  <span className="font-mono text-slate-200">
                    Loading more libraries...
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-6 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-600"
                >
                  <span>Load More Libraries</span>
                  <span className="rounded-md bg-white/15 px-2 py-0.5 font-mono text-xs">
                    +{Math.min(30, total - items.length)}
                  </span>
                </button>
              )}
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
        id="explore-mobile-controls-popup"
        role="dialog"
        aria-modal="false"
        aria-label="Filter controls"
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
              aria-label="Close filters"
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
        aria-controls="explore-mobile-controls-popup"
        aria-label={mobileControlsOpen ? "Close filter controls" : "Open filter controls"}
        className={`fixed right-4 bottom-5 z-30 inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-all duration-200 active:scale-95 lg:hidden ${
          mobileControlsOpen
            ? "border-blue-500 bg-blue-600 text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.55)]"
            : "border-slate-800 bg-[#0B1220] text-white shadow-[4px_4px_0_0_rgba(37,99,235,0.9)] hover:border-blue-500"
        }`}
      >
        {mobileControlsOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <SlidersHorizontal className="h-4 w-4 text-blue-400" aria-hidden="true" />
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

      <CompareLibrariesModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        availableLibraries={items}
      />
    </div>
  );
}
