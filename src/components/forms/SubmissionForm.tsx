"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { CATEGORIES, type SubmissionType } from "@/lib/types/library";

interface SubmissionFormProps {
  mode: SubmissionType;
  initialLibrarySlug?: string;
}

export function SubmissionForm({
  mode,
  initialLibrarySlug = "",
}: SubmissionFormProps) {
  const [type, setType] = useState<SubmissionType>(mode);
  const [libraryName, setLibraryName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [targetLibrarySlug, setTargetLibrarySlug] =
    useState(initialLibrarySlug);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [submitterName, setSubmitterName] = useState("");
  const [submitterEmail, setSubmitterEmail] = useState("");
  const [relationship, setRelationship] = useState<
    "creator" | "maintainer" | "community"
  >(mode === "submission" ? "community" : "maintainer");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug)
        ? prev.filter((item) => item !== slug)
        : prev.length < 4
          ? [...prev, slug]
          : prev
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          libraryName,
          websiteUrl,
          targetLibrarySlug: targetLibrarySlug || null,
          categories: selectedCategories,
          description,
          submitterName: submitterName || null,
          submitterEmail,
          relationship,
          notes: notes || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        const fieldMessages = data.details
          ? Object.values(data.details).flat().join(" · ")
          : null;
        throw new Error(fieldMessages || data.error || "Submission failed");
      }

      setSubmittedId(data.submission?.id ?? "received");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not send your request"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-blue-600" />
        <h2 className="font-pixel mt-3 text-2xl text-slate-950">
          {type === "submission"
            ? "Submission Received"
            : "Owner Request Logged"}
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Thank you! Our curation queue has recorded your request (ref:{" "}
          <span className="font-mono text-xs text-slate-800">
            {submittedId.slice(-8)}
          </span>
          ) for manual review.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedId(null);
            setLibraryName("");
            setWebsiteUrl("");
            setDescription("");
            setNotes("");
            setSelectedCategories([]);
          }}
          className="mt-5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8"
    >
      {mode !== "submission" && (
        <div>
          <label className="block font-mono text-xs font-semibold text-slate-700 uppercase">
            Request Type
          </label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setType("owner_update")}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                type === "owner_update"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              Update / Correct Listing
            </button>
            <button
              type="button"
              onClick={() => setType("owner_removal")}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors ${
                type === "owner_removal"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              Request Removal
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="libraryName"
            className="block text-sm font-medium text-slate-800"
          >
            Library Name <span className="text-blue-600">*</span>
          </label>
          <input
            id="libraryName"
            required
            type="text"
            value={libraryName}
            onChange={(e) => setLibraryName(e.target.value)}
            placeholder="e.g. Base UI, Motion, Lucide"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="websiteUrl"
            className="block text-sm font-medium text-slate-800"
          >
            Official Website URL <span className="text-blue-600">*</span>
          </label>
          <input
            id="websiteUrl"
            required
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://example.dev"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {type !== "submission" && (
        <div>
          <label
            htmlFor="targetLibrarySlug"
            className="block text-sm font-medium text-slate-800"
          >
            uidex Listing Slug (optional)
          </label>
          <input
            id="targetLibrarySlug"
            type="text"
            value={targetLibrarySlug}
            onChange={(e) => setTargetLibrarySlug(e.target.value)}
            placeholder="e.g. shadcn-ui"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          />
        </div>
      )}

      {type === "submission" && (
        <div>
          <span className="block text-sm font-medium text-slate-800">
            Categories (select up to 4)
          </span>
          <div className="mt-2 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const selected = selectedCategories.includes(cat.slug);
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => toggleCategory(cat.slug)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                    selected
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-800"
        >
          {type === "submission"
            ? "Why is this library useful? *"
            : type === "owner_removal"
              ? "Removal Verification & Details *"
              : "Requested Metadata Updates *"}
        </label>
        <textarea
          id="description"
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={
            type === "submission"
              ? "Describe what it helps developers build, supported frameworks, and links to docs or GitHub..."
              : "Specify the fields to update or confirm domain ownership for listing removal..."
          }
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="submitterName"
            className="block text-sm font-medium text-slate-800"
          >
            Your Name
          </label>
          <input
            id="submitterName"
            type="text"
            value={submitterName}
            onChange={(e) => setSubmitterName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="submitterEmail"
            className="block text-sm font-medium text-slate-800"
          >
            Email <span className="text-blue-600">*</span>
          </label>
          <input
            id="submitterEmail"
            required
            type="email"
            value={submitterEmail}
            onChange={(e) => setSubmitterEmail(e.target.value)}
            placeholder="you@domain.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="relationship"
            className="block text-sm font-medium text-slate-800"
          >
            Relationship
          </label>
          <select
            id="relationship"
            value={relationship}
            onChange={(e) =>
              setRelationship(
                e.target.value as "creator" | "maintainer" | "community"
              )
            }
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
          >
            <option value="creator">Creator / Author</option>
            <option value="maintainer">Maintainer / Team</option>
            <option value="community">Community Member</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="notes"
          className="block text-sm font-medium text-slate-800"
        >
          Additional Notes (Docs URL, GitHub URL, etc.)
        </label>
        <input
          id="notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional GitHub repo or documentation link"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-400 focus:bg-white focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          All submissions are manually reviewed before publishing.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Sending..." : "Submit for Review"}</span>
        </button>
      </div>
    </form>
  );
}
