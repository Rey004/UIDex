import type { Metadata } from "next";
import Link from "next/link";
import { SubmissionForm } from "@/components/forms/SubmissionForm";

export const metadata: Metadata = {
  title: "Submit a Library",
  description:
    "Suggest a UI component library, design system, icon pack, or animation toolkit for manual curation on uidex.",
};

export default function SubmitPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
          Community &amp; Creator Suggestions
        </span>
        <h1 className="font-pixel mt-1 text-3xl text-slate-950 sm:text-4xl">
          Submit a UI Library
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Built or discovered a great UI library, headless primitive set, or
          design system? Share it below. Every submission goes into our manual
          curation queue so metadata and tags stay accurate.
        </p>
        <p className="mt-2 text-xs text-slate-500">
          Already listed and need to update or remove your project?{" "}
          <Link href="/owners" className="font-medium text-blue-600 hover:underline">
            Use the Library Owner Support form →
          </Link>
        </p>
      </div>

      <SubmissionForm mode="submission" />
    </div>
  );
}
