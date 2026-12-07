import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use and independence notice for uidex Directory.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
        Legal
      </span>
      <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
        Terms of Use
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <section>
          <h2 className="text-base font-semibold text-slate-950">
            1. Independent Directory
          </h2>
          <p className="mt-1.5">
            uidex is an independent discovery directory indexing publicly
            available frontend libraries, design systems, and developer tools.
            Trademarks, logos, and product names remain the property of their
            respective owners, and inclusion does not imply endorsement or
            official partnership.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-950">
            2. Accuracy &amp; External Links
          </h2>
          <p className="mt-1.5">
            While we curate and refresh library metadata carefully, licensing,
            pricing, and framework compatibility may change upstream. Always
            verify terms and licenses on the official library website before
            adopting a package in production.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-950">
            3. Owner Takedown &amp; Correction Rights
          </h2>
          <p className="mt-1.5">
            Library owners may request corrections or complete removal of their
            listing at any time via the{" "}
            <Link href="/owners" className="text-blue-600 hover:underline">
              For Library Owners
            </Link>{" "}
            page.
          </p>
        </section>
      </div>
    </div>
  );
}
