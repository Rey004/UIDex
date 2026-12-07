import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BookmarksClient } from "@/components/bookmarks/BookmarksClient";

export const metadata: Metadata = {
  title: "Bookmarks & Recently Viewed",
  description:
    "Access your locally saved UI libraries and recently viewed resources without mandatory sign-in.",
};

export default function BookmarksPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="h-10 w-64 animate-pulse rounded-xl bg-slate-200" />
        </div>
      }
    >
      <BookmarksClient />
    </Suspense>
  );
}
