"use client";

import React from "react";
import Link from "next/link";
import { Bookmark, ExternalLink } from "lucide-react";
import {
  getCategoryMeta,
  type LibraryRecord,
} from "@/lib/types/library";
import { LibraryCover } from "@/components/library/LibraryCover";
import { LibraryLogoBadge } from "@/components/library/LibraryLogoBadge";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

interface LibraryCardProps {
  library: LibraryRecord;
  compactMobile?: boolean;
}

const PRICING_BADGE: Record<
  LibraryRecord["pricing"],
  { label: string; className: string }
> = {
  free: {
    label: "Free",
    className: "border-blue-200/80 bg-blue-50/80 text-blue-700",
  },
  freemium: {
    label: "Freemium",
    className: "border-slate-200 bg-slate-100 text-slate-700",
  },
  paid: {
    label: "Paid",
    className: "border-slate-300 bg-slate-900 text-white",
  },
};

export function LibraryCard({
  library,
  compactMobile = false,
}: LibraryCardProps) {
  const { isBookmarked, toggleBookmark, hydrated } = useUserLibrary();
  const bookmarked = hydrated && isBookmarked(library.slug);
  const primaryCat = getCategoryMeta(library.categories[0] ?? "");
  const pricing = PRICING_BADGE[library.pricing] ?? PRICING_BADGE.free;

  const techTags = [...library.frameworks.slice(0, 1), ...library.styling.slice(0, 1)];
  const extraCount =
    library.frameworks.length + library.styling.length - techTags.length;

  return (
    <Link
      href={`/libraries/${library.slug}`}
      className={`group flex h-full flex-col overflow-hidden border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_10px_28px_-12px_rgba(37,99,235,0.18)] ${
        compactMobile ? "rounded-xl sm:rounded-2xl" : "rounded-2xl"
      }`}
    >
      <LibraryCover
        name={library.name}
        ogImageUrl={library.ogImageUrl}
        twitterImageUrl={library.twitterImageUrl}
        logoUrl={library.logoUrl}
        categorySymbol={primaryCat?.symbol ?? "◈"}
        size="card"
        compactMobile={compactMobile}
      />

      <div
        className={`flex flex-1 flex-col ${
          compactMobile ? "p-2.5 sm:p-4" : "p-4"
        }`}
      >
        {/* Title Row + Bookmark */}
        <div className="flex items-center justify-between gap-1.5 sm:items-start sm:gap-2">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            {library.logoUrl && (
              <LibraryLogoBadge
                name={library.name}
                logoUrl={library.logoUrl}
                size="sm"
              />
            )}
            <h3
              className={`truncate font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-blue-600 ${
                compactMobile ? "text-[13px] sm:text-base" : "text-base"
              }`}
            >
              {library.name}
            </h3>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${pricing.className} ${
                compactMobile ? "hidden sm:inline-flex" : ""
              }`}
            >
              {pricing.label}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleBookmark(library.slug);
              }}
              aria-label={
                bookmarked
                  ? `Remove ${library.name} from bookmarks`
                  : `Bookmark ${library.name}`
              }
              aria-pressed={bookmarked}
              className={`inline-flex items-center justify-center rounded-lg border transition-colors ${
                compactMobile ? "h-6 w-6 sm:h-8 sm:w-8" : "h-8 w-8"
              } ${
                bookmarked
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-600"
              }`}
            >
              <Bookmark
                className={`${
                  compactMobile ? "h-3 w-3 sm:h-4 sm:w-4" : "h-4 w-4"
                } ${bookmarked ? "fill-blue-600" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Description */}
        <p
          className={`line-clamp-2 flex-1 text-slate-600 ${
            compactMobile
              ? "mt-1.5 text-[11px] leading-snug sm:mt-2 sm:text-sm sm:leading-relaxed"
              : "mt-2 text-sm leading-relaxed"
          }`}
        >
          {library.tagline || library.description}
        </p>

        {/* Compact Tag Row + Direct Visit Button */}
        <div
          className={`flex items-center justify-between gap-1.5 border-t border-slate-100 sm:gap-2 ${
            compactMobile ? "mt-2.5 pt-2 sm:mt-4 sm:pt-3" : "mt-4 pt-3"
          }`}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {primaryCat && (
              <span
                className={`truncate rounded-md bg-blue-50/90 font-medium text-blue-700 ${
                  compactMobile
                    ? "max-w-[78px] px-1.5 py-0.5 text-[10px] sm:max-w-none sm:px-2 sm:text-[11px]"
                    : "px-2 py-0.5 text-[11px]"
                }`}
              >
                {primaryCat.shortLabel}
              </span>
            )}
            {techTags.map((tag) => (
              <span
                key={tag}
                className={`rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 ${
                  compactMobile ? "hidden sm:inline-flex" : ""
                }`}
              >
                {tag}
              </span>
            ))}
            {extraCount > 0 && (
              <span
                className={`font-mono text-[11px] text-slate-400 ${
                  compactMobile ? "hidden sm:inline" : ""
                }`}
              >
                +{extraCount}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              window.open(library.websiteUrl, "_blank", "noopener,noreferrer");
            }}
            aria-label={`Visit ${library.name} official website`}
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 ${
              compactMobile
                ? "px-1.5 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]"
                : "px-2.5 py-1 text-[11px]"
            }`}
          >
            <span>Visit</span>
            <ExternalLink
              className={compactMobile ? "h-2.5 w-2.5 sm:h-3 sm:w-3" : "h-3 w-3"}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </Link>
  );
}
