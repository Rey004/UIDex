import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for uidex Directory.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
        Legal
      </span>
      <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
        Privacy Policy
      </h1>
      <div className="mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        <section>
          <h2 className="text-base font-semibold text-slate-950">
            1. Local-First Bookmarks &amp; History
          </h2>
          <p className="mt-1.5">
            uidex does not require user registration. Your bookmarked
            libraries and recently viewed history are stored directly in your
            browser&apos;s local storage (`localStorage`) and remain on your
            device unless you clear your browser data.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-950">
            2. Aggregate Engagement Signals
          </h2>
          <p className="mt-1.5">
            When you view a library detail page or toggle a bookmark, uidex
            records an anonymous, aggregate counter increment for that library
            slug so popular resources can be ranked fairly without tracking
            individual user profiles.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-950">
            3. Submissions &amp; Owner Requests
          </h2>
          <p className="mt-1.5">
            Information submitted through the Submit a Library or For Library
            Owners forms (including contact email) is used solely to review,
            verify, update, or remove directory listings.
          </p>
        </section>
      </div>
    </div>
  );
}
