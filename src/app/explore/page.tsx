import React, { Suspense } from "react";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { searchPublishedLibraries } from "@/lib/services/library.service";
import { ExploreClient } from "@/components/explore/ExploreClient";

export const metadata: Metadata = {
  title: "Explore Directory",
  description:
    "Browse and filter UI component libraries, design systems, animation engines, and icon sets by framework, styling, and pricing.",
};

async function getCachedExploreLibraries(params: {
  q: string;
  category: string;
  framework: string;
  styling: string;
  pricing: string;
  sort: "recent" | "popular" | "alpha";
  page: number;
  limit: number;
}) {
  "use cache";
  cacheTag("libraries");
  cacheLife("minutes");
  if (!process.env.MONGODB_URI) {
    return { items: [], total: 0, page: 1, totalPages: 1 };
  }
  try {
    return await searchPublishedLibraries(params);
  } catch {
    return { items: [], total: 0, page: 1, totalPages: 1 };
  }
}

async function ExploreResults({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const str = (key: string, fallback = "") => {
    const val = sp[key];
    return typeof val === "string" ? val : fallback;
  };

  const q = str("q");
  const category = str("category", "all");
  const framework = str("framework", "all");
  const styling = str("styling", "all");
  const pricing = str("pricing", "all");
  const rawSort = str("sort", "recent");
  const sort =
    rawSort === "popular" || rawSort === "alpha" || rawSort === "recent"
      ? rawSort
      : "recent";
  const page = Number.parseInt(str("page", "1"), 10) || 1;

  const data = await getCachedExploreLibraries({
    q,
    category,
    framework,
    styling,
    pricing,
    sort,
    page,
    limit: 30,
  });

  return (
    <ExploreClient
      initialItems={data.items}
      initialTotal={data.total}
      initialPage={data.page}
      initialTotalPages={data.totalPages}
      initialFilters={{
        q,
        category,
        framework,
        styling,
        pricing,
        sort,
      }}
    />
  );
}

function ExploreSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="h-9 w-64 animate-pulse rounded-xl bg-slate-200/70" />
      <div className="mt-6 h-20 animate-pulse rounded-2xl bg-slate-200/60" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
          />
        ))}
      </div>
    </div>
  );
}

export default function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<ExploreSkeleton />}>
      <ExploreResults searchParams={searchParams} />
    </Suspense>
  );
}
