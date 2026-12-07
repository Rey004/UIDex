"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  Globe,
  KeyRound,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import {
  CATEGORIES,
  FRAMEWORKS,
  PRICING_OPTIONS,
  STYLING_OPTIONS,
  type ExtractedMetadata,
  type LibraryRecord,
  type PricingTier,
  type SubmissionRecord,
} from "@/lib/types/library";

interface DraftListingForm {
  editingId: string | null;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  websiteUrl: string;
  docsUrl: string;
  githubUrl: string;
  ogImageUrl: string;
  twitterImageUrl: string;
  logoUrl: string;
  categories: string[];
  frameworks: string[];
  styling: string[];
  pricing: PricingTier;
  license: string;
  featuresText: string;
  featured: boolean;
}

const EMPTY_FORM: DraftListingForm = {
  editingId: null,
  name: "",
  slug: "",
  tagline: "",
  description: "",
  websiteUrl: "",
  docsUrl: "",
  githubUrl: "",
  ogImageUrl: "",
  twitterImageUrl: "",
  logoUrl: "",
  categories: ["ui-components"],
  frameworks: ["React"],
  styling: ["Tailwind CSS"],
  pricing: "free",
  license: "MIT",
  featuresText: "",
  featured: false,
};

export function CuratorWorkbench() {
  const [adminKey, setAdminKey] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [extractUrl, setExtractUrl] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [extractedMeta, setExtractedMeta] = useState<ExtractedMetadata | null>(
    null
  );

  const [form, setForm] = useState<DraftListingForm>(EMPTY_FORM);
  const [listings, setListings] = useState<LibraryRecord[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [activePanel, setActivePanel] = useState<
    "ingest" | "listings" | "submissions"
  >("ingest");

  const authHeaders = (keyOverride?: string) => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${keyOverride ?? adminKey}`,
  });

  const loadWorkspaceData = async (keyOverride?: string) => {
    const headers = authHeaders(keyOverride);
    const [libRes, subRes] = await Promise.all([
      fetch("/api/ingest/libraries", { headers }),
      fetch("/api/ingest/submissions", { headers }),
    ]);

    if (libRes.status === 401 || subRes.status === 401) {
      throw new Error("Invalid curator key");
    }
    if (!libRes.ok || !subRes.ok) {
      throw new Error("Failed to load curator workspace");
    }

    const libJson = await libRes.json();
    const subJson = await subRes.json();
    setListings(libJson.items ?? []);
    setSubmissions(subJson.items ?? []);
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      await loadWorkspaceData(adminKey);
      setUnlocked(true);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Unauthorized");
    }
  };

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    setExtracting(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/ingest/extract", {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ url: extractUrl }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Extraction failed");
      }

      const meta = data.metadata as ExtractedMetadata;
      setExtractedMeta(meta);
      setForm({
        ...EMPTY_FORM,
        name: meta.name,
        slug: meta.suggestedSlug,
        tagline: meta.description.slice(0, 140) || `${meta.name} UI library`,
        description: meta.description || `${meta.name} frontend UI library.`,
        websiteUrl: meta.finalUrl,
        docsUrl: meta.docsUrl ?? "",
        githubUrl: meta.githubUrl ?? "",
        ogImageUrl: meta.ogImageUrl ?? "",
        twitterImageUrl: meta.twitterImageUrl ?? "",
        logoUrl: meta.logoUrl ?? "",
      });
      setStatusMessage("Metadata extracted. Review and edit before publishing.");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to extract URL"
      );
    } finally {
      setExtracting(false);
    }
  };

  const toggleMulti = (
    field: "categories" | "frameworks" | "styling",
    val: string
  ) => {
    setForm((prev) => {
      const current = prev[field];
      const next = current.includes(val)
        ? current.filter((item) => item !== val)
        : [...current, val];
      return { ...prev, [field]: next };
    });
  };

  const handleSaveListing = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMessage(null);
    setStatusMessage(null);

    const payload = {
      name: form.name,
      slug: form.slug,
      tagline: form.tagline,
      description: form.description,
      websiteUrl: form.websiteUrl,
      docsUrl: form.docsUrl || null,
      githubUrl: form.githubUrl || null,
      ogImageUrl: form.ogImageUrl || null,
      twitterImageUrl: form.twitterImageUrl || null,
      logoUrl: form.logoUrl || null,
      categories: form.categories,
      frameworks: form.frameworks,
      styling: form.styling,
      pricing: form.pricing,
      license: form.license || null,
      features: form.featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      featured: form.featured,
      status: "published" as const,
      placementTier: form.featured ? ("featured" as const) : ("standard" as const),
    };

    try {
      const url = form.editingId
        ? `/api/ingest/libraries/${form.editingId}`
        : "/api/ingest/libraries";
      const method = form.editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        const fieldDetails = data.details
          ? Object.values(data.details).flat().join(" · ")
          : null;
        throw new Error(fieldDetails || data.error || "Save failed");
      }

      setStatusMessage(
        form.editingId
          ? `Updated listing "${data.library.name}".`
          : `Published "${data.library.name}" to /libraries/${data.library.slug}.`
      );
      setForm(EMPTY_FORM);
      setExtractedMeta(null);
      setExtractUrl("");
      await loadWorkspaceData();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (lib: LibraryRecord) => {
    setForm({
      editingId: lib.id,
      name: lib.name,
      slug: lib.slug,
      tagline: lib.tagline,
      description: lib.description,
      websiteUrl: lib.websiteUrl,
      docsUrl: lib.docsUrl ?? "",
      githubUrl: lib.githubUrl ?? "",
      ogImageUrl: lib.ogImageUrl ?? "",
      twitterImageUrl: lib.twitterImageUrl ?? "",
      logoUrl: lib.logoUrl ?? "",
      categories: lib.categories,
      frameworks: lib.frameworks,
      styling: lib.styling,
      pricing: lib.pricing,
      license: lib.license ?? "",
      featuresText: lib.features.join("\n"),
      featured: lib.featured,
    });
    setActivePanel("ingest");
    setStatusMessage(`Editing "${lib.name}".`);
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Remove "${name}" from the directory?`)) return;
    const res = await fetch(`/api/ingest/libraries/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    });
    if (res.ok) {
      setStatusMessage(`Deleted "${name}".`);
      await loadWorkspaceData();
    }
  };

  const updateSubmission = async (
    id: string,
    status: "approved" | "rejected" | "resolved"
  ) => {
    const res = await fetch(`/api/ingest/submissions/${id}`, {
      method: "PATCH",
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await loadWorkspaceData();
    }
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <form
          onSubmit={handleUnlock}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <KeyRound className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-pixel text-xl text-slate-950">
                Private Curator Ingestion
              </h1>
              <p className="text-xs text-slate-500">
                Owner key required (`ADMIN_INGEST_KEY`)
              </p>
            </div>
          </div>

          <input
            type="password"
            required
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Enter ADMIN_INGEST_KEY"
            className="mt-5 w-full rounded-xl border border-slate-200 bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
          />

          {authError && (
            <p className="mt-2 text-xs text-red-600">{authError}</p>
          )}

          <button
            type="submit"
            className="mt-4 w-full rounded-xl bg-slate-950 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
          >
            Unlock Ingestion Workflow
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="font-mono text-xs text-blue-600 uppercase">
            Private Owner Workflow
          </span>
          <h1 className="font-pixel text-3xl text-slate-950">
            Curator Ingestion Studio
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActivePanel("ingest")}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
              activePanel === "ingest"
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            URL Ingestion &amp; Editor
          </button>
          <button
            type="button"
            onClick={() => setActivePanel("listings")}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
              activePanel === "listings"
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Listings ({listings.length})
          </button>
          <button
            type="button"
            onClick={() => setActivePanel("submissions")}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium ${
              activePanel === "submissions"
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-700"
            }`}
          >
            Queue ({submissions.filter((s) => s.status === "pending").length})
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}
      {errorMessage && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {activePanel === "ingest" && (
        <div className="mt-6 space-y-6">
          {/* Step 1: URL Extraction */}
          <form
            onSubmit={handleExtract}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <label
              htmlFor="extractUrl"
              className="block font-mono text-xs font-semibold text-slate-700 uppercase"
            >
              Step 1 · Extract Metadata from Website URL
            </label>
            <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Globe className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="extractUrl"
                  type="url"
                  required
                  value={extractUrl}
                  onChange={(e) => setExtractUrl(e.target.value)}
                  placeholder="https://ui.shadcn.com"
                  className="w-full rounded-xl border border-slate-200 bg-[#FAFBFD] py-2.5 pr-4 pl-9 text-sm focus:border-blue-400 focus:bg-white focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={extracting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 ${extracting ? "animate-spin" : ""}`}
                />
                <span>{extracting ? "Extracting..." : "Fetch Metadata"}</span>
              </button>
            </div>

            {extractedMeta?.duplicate && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
                Duplicate URL detected: already listed as{" "}
                <strong>{extractedMeta.duplicate.name}</strong> (
                <code>/libraries/{extractedMeta.duplicate.slug}</code>).
              </div>
            )}
          </form>

          {/* Step 2: Review & Edit Before Publishing */}
          <form
            onSubmit={handleSaveListing}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-pixel text-xl text-slate-950">
                {form.editingId
                  ? "Edit Existing Listing"
                  : "Step 2 · Review & Publish Listing"}
              </h2>
              {form.editingId && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="text-xs text-slate-500 hover:text-slate-900"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="slug-name"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 font-mono text-sm"
              />
              <input
                required
                placeholder="Short 1-line tagline"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
              />
              <textarea
                required
                rows={3}
                placeholder="Detailed description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-2"
              />
              <input
                required
                type="url"
                placeholder="Website URL"
                value={form.websiteUrl}
                onChange={(e) =>
                  setForm({ ...form, websiteUrl: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="Docs URL (optional)"
                value={form.docsUrl}
                onChange={(e) => setForm({ ...form, docsUrl: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="GitHub URL (optional)"
                value={form.githubUrl}
                onChange={(e) =>
                  setForm({ ...form, githubUrl: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="Logo / Favicon URL (optional)"
                value={form.logoUrl}
                onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="OG Image URL (optional)"
                value={form.ogImageUrl}
                onChange={(e) =>
                  setForm({ ...form, ogImageUrl: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <input
                type="url"
                placeholder="Twitter Image URL (optional)"
                value={form.twitterImageUrl}
                onChange={(e) =>
                  setForm({ ...form, twitterImageUrl: e.target.value })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <span className="font-mono text-xs font-semibold text-slate-600 uppercase">
                Categories
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => toggleMulti("categories", c.slug)}
                    className={`rounded-lg border px-2.5 py-1 text-xs ${
                      form.categories.includes(c.slug)
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-semibold text-slate-600 uppercase">
                Frameworks
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {FRAMEWORKS.map((fw) => (
                  <button
                    key={fw}
                    type="button"
                    onClick={() => toggleMulti("frameworks", fw)}
                    className={`rounded-lg border px-2.5 py-1 text-xs ${
                      form.frameworks.includes(fw)
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {fw}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono text-xs font-semibold text-slate-600 uppercase">
                Styling Technologies
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {STYLING_OPTIONS.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => toggleMulti("styling", st)}
                    className={`rounded-lg border px-2.5 py-1 text-xs ${
                      form.styling.includes(st)
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <select
                value={form.pricing}
                onChange={(e) =>
                  setForm({ ...form, pricing: e.target.value as PricingTier })
                }
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              >
                {PRICING_OPTIONS.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
              <input
                placeholder="License (e.g. MIT)"
                value={form.license}
                onChange={(e) => setForm({ ...form, license: e.target.value })}
                className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
              <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                <span>Featured on Homepage</span>
              </label>
            </div>

            <textarea
              rows={3}
              placeholder="Key features (one per line)"
              value={form.featuresText}
              onChange={(e) =>
                setForm({ ...form, featuresText: e.target.value })
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
            />

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              <span>
                {saving
                  ? "Saving..."
                  : form.editingId
                    ? "Save Changes"
                    : "Publish Listing"}
              </span>
            </button>
          </form>
        </div>
      )}

      {activePanel === "listings" && (
        <div className="mt-6 space-y-2.5">
          {listings.map((lib) => (
            <div
              key={lib.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <strong className="text-sm text-slate-950">{lib.name}</strong>
                  <span className="font-mono text-xs text-slate-400">
                    /{lib.slug}
                  </span>
                  {lib.featured && (
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] text-blue-700">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500">{lib.websiteUrl}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(lib)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-blue-300"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(lib.id, lib.name)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:border-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activePanel === "submissions" && (
        <div className="mt-6 space-y-3">
          {submissions.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              No submissions or owner requests yet.
            </p>
          ) : (
            submissions.map((sub) => (
              <div
                key={sub.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 uppercase">
                      {sub.type}
                    </span>
                    <strong className="text-sm text-slate-950">
                      {sub.libraryName}
                    </strong>
                    <span className="font-mono text-xs text-slate-500">
                      ({sub.status})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setExtractUrl(sub.websiteUrl);
                        setActivePanel("ingest");
                      }}
                      className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700"
                    >
                      Load URL into Ingest
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSubmission(sub.id, "approved")}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                    >
                      Mark Approved
                    </button>
                    <button
                      type="button"
                      onClick={() => updateSubmission(sub.id, "resolved")}
                      className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs"
                    >
                      Resolve
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-600">{sub.description}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {sub.websiteUrl} · {sub.submitterEmail} ({sub.relationship})
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
