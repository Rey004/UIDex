"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { History, ArrowRight } from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";
import type { LibraryRecord } from "@/lib/types/library";
import { MobileLibrarySwiper } from "@/components/home/MobileLibrarySwiper";

export function RecentlyViewedStrip() {
  const { recentViews, hydrated } = useUserLibrary();
  const [libraries, setLibraries] = useState<LibraryRecord[]>([]);

  const slugsKey = recentViews
    .slice(0, 6)
    .map((r) => r.slug)
    .join(",");

  useEffect(() => {
    if (!hydrated || !slugsKey) return;

    let cancelled = false;
    fetch(`/api/libraries?slugs=${encodeURIComponent(slugsKey)}`)
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => {
        if (!cancelled && Array.isArray(data.items)) {
          setLibraries(data.items);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [hydrated, slugsKey]);

  if (!hydrated || !slugsKey || libraries.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
            <History className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="font-pixel text-xl text-slate-950 sm:text-2xl">
              Recently Viewed
            </h2>
            <p className="text-xs text-slate-500">
              Pick up where you left off in this browser
            </p>
          </div>
        </div>

        <Link
          href="/bookmarks?tab=recent"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-blue-600 hover:text-blue-700 sm:text-sm"
        >
          <span>Full history</span>
          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </Link>
      </div>

      <MobileLibrarySwiper libraries={libraries} label="Recently Viewed" />
    </section>
  );
}
