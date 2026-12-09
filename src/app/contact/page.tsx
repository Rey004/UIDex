import type { Metadata } from "next";
import Link from "next/link";
import { Coffee, MessageSquare, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the uidex team.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
        Get in Touch
      </span>
      <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
        Contact uidex
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        Have feedback on the directory, broken link reports, or partnership
        questions? Choose the right channel below.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/submit"
          className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
        >
          <MessageSquare className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 text-base font-semibold text-slate-950">
            Suggest a Library
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Submit new UI toolkits, design systems, or icon packs for review.
          </p>
        </Link>

        <Link
          href="/owners"
          className="rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-blue-300"
        >
          <Shield className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 text-base font-semibold text-slate-950">
            Library Owner Support
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Request metadata corrections, branding updates, or listing removal.
          </p>
        </Link>

        <a
          href="https://buymeacoffee.com/revanshu"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-blue-200 bg-blue-50/40 p-6 transition-colors hover:border-blue-400 hover:bg-blue-50/70"
        >
          <Coffee className="h-5 w-5 text-blue-600" />
          <h2 className="mt-3 text-base font-semibold text-slate-950">
            Support uidex
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            uidex is free to use—support ongoing curation on Buy Me a Coffee.
          </p>
        </a>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
        All library additions, metadata corrections, and owner removal requests
        are routed directly to the uidex team through the{" "}
        <Link href="/submit" className="font-medium text-blue-600 hover:underline">
          Submit a Library
        </Link>{" "}
        or{" "}
        <Link href="/owners" className="font-medium text-blue-600 hover:underline">
          Owner Support
        </Link>{" "}
        forms above.
      </div>
    </div>
  );
}
