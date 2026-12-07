import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SubmissionForm } from "@/components/forms/SubmissionForm";

export const metadata: Metadata = {
  title: "For Library Owners",
  description:
    "Request metadata corrections, branding updates, or listing removal for your UI library on uidex.",
};

async function OwnersContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const action = sp.action === "remove" ? "owner_removal" : "owner_update";
  const librarySlug = typeof sp.library === "string" ? sp.library : "";

  return <SubmissionForm mode={action} initialLibrarySlug={librarySlug} />;
}

export default function OwnersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
          For Library Owners &amp; Maintainers
        </span>
        <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
          Manage Your Listing
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          uidex is an independent discovery directory and does not imply
          official affiliation with listed projects. If you maintain a featured
          library and want to correct technical details, refresh links/logos, or
          opt out of the directory, submit a request below.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="h-96 animate-pulse rounded-2xl border border-slate-200 bg-white" />
        }
      >
        <OwnersContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
