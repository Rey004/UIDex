"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bookmark,
  Download,
  FolderKanban,
  History,
  Trash2,
} from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import type { LibraryRecord } from "@/lib/types/library";
import { LibraryCard } from "@/components/library/LibraryCard";

export function BookmarksClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab =
    searchParams.get("tab") === "recent" ? "recent" : "bookmarks";

  const {
    bookmarks,
    recentViews,
    hydrated,
    clearBookmarks,
    clearRecentViews,
  } = useUserLibrary();

  const [savedLibraries, setSavedLibraries] = useState<LibraryRecord[]>([]);
  const [recentLibraries, setRecentLibraries] = useState<LibraryRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const bookmarkSlugs = bookmarks.map((b) => b.slug).join(",");
  const recentSlugs = recentViews.map((r) => r.slug).join(",");

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;

    const load = async () => {
      if (!bookmarkSlugs && !recentSlugs) return;
      setLoading(true);
      try {
        const [savedRes, recentRes] = await Promise.all([
          bookmarkSlugs
            ? fetch(
                `/api/libraries?slugs=${encodeURIComponent(bookmarkSlugs)}`
              ).then((r) => (r.ok ? r.json() : { items: [] }))
            : Promise.resolve({ items: [] }),
          recentSlugs
            ? fetch(
                `/api/libraries?slugs=${encodeURIComponent(recentSlugs)}`
              ).then((r) => (r.ok ? r.json() : { items: [] }))
            : Promise.resolve({ items: [] }),
        ]);

        if (!cancelled) {
          setSavedLibraries(savedRes.items ?? []);
          setRecentLibraries(recentRes.items ?? []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [hydrated, bookmarkSlugs, recentSlugs]);

  const visibleSaved = bookmarkSlugs ? savedLibraries : [];
  const visibleRecent = recentSlugs ? recentLibraries : [];

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      bookmarks: visibleSaved.map((lib) => ({
        name: lib.name,
        slug: lib.slug,
        websiteUrl: lib.websiteUrl,
        categories: lib.categories,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "uidex-bookmarks.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
            Local Workspace
          </span>
          <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
            Bookmarks &amp; History
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Saved directly in your browser&apos;s local storage—no account or
            sign-in required.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === "bookmarks" && visibleSaved.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
              >
                <Download className="h-3.5 w-3.5" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={clearBookmarks}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear Saved
              </button>
            </>
          )}
          {activeTab === "recent" && visibleRecent.length > 0 && (
            <button
              type="button"
              onClick={clearRecentViews}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:border-red-200 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear History
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-2xl border border-slate-200 bg-white p-1">
          <button
            type="button"
            onClick={() => router.replace("/bookmarks", { scroll: false })}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "bookmarks"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <Bookmark className="h-4 w-4" />
            <span>Saved Bookmarks</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? bookmarks.length : 0}
            </span>
          </button>
          <button
            type="button"
            onClick={() =>
              router.replace("/bookmarks?tab=recent", { scroll: false })
            }
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "recent"
                ? "bg-slate-950 text-white"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            <History className="h-4 w-4" />
            <span>Recently Viewed</span>
            <span className="rounded-md bg-blue-500/20 px-1.5 py-0.5 font-mono text-xs">
              {hydrated ? recentViews.length : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Future Collections Architecture Preview */}
      {activeTab === "bookmarks" && (
        <div className="bg-atlas-grid-blue mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-200/80 p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-600">
              <FolderKanban className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-slate-950">
                  Collections &amp; Cloud Sync
                </h2>
                <span className="rounded-md bg-blue-600 px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                  NEXT ITERATION
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                Bookmarks are already stored in a collection-ready format so you
                will be able to group saved libraries into custom project stacks
                in a future release.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Grid Content */}
      <div className="mt-6">
        {!hydrated || loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : activeTab === "bookmarks" ? (
          visibleSaved.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSaved.map((lib) => (
                <LibraryCard key={lib.id} library={lib} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <Bookmark className="mx-auto h-8 w-8 text-blue-400" />
              <h2 className="font-pixel mt-3 text-xl text-slate-900">
                No saved libraries yet
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Click the bookmark icon on any UI library card or detail page to
                save it here.
              </p>
              <Link
                href="/explore"
                className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Explore Directory
              </Link>
            </div>
          )
        ) : visibleRecent.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRecent.map((lib) => (
              <LibraryCard key={lib.id} library={lib} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <History className="mx-auto h-8 w-8 text-blue-400" />
            <h2 className="font-pixel mt-3 text-xl text-slate-900">
              No browsing history yet
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Libraries you inspect will automatically appear here for quick
              revisits.
            </p>
            <Link
              href="/explore"
              className="mt-5 inline-flex items-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Start Discovering
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
