"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bookmark, Check, Share2 } from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

export function LibraryDetailActions({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const { isBookmarked, toggleBookmark, recordView, hydrated } =
    useUserLibrary();
  const recordedRef = useRef(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!recordedRef.current) {
      recordedRef.current = true;
      recordView(slug);
    }
  }, [slug, recordView]);

  const bookmarked = hydrated && isBookmarked(slug);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => toggleBookmark(slug)}
        aria-pressed={bookmarked}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
          bookmarked
            ? "border-blue-600 bg-blue-600 text-white shadow-xs hover:bg-blue-700"
            : "border-slate-300 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700"
        }`}
      >
        <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-white" : ""}`} />
        <span>{bookmarked ? "Bookmarked" : `Save ${name}`}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-blue-600" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
