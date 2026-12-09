"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { GitCompare, ExternalLink, X } from "lucide-react";
import type { LibraryRecord } from "@/lib/types/library";
import type { LibraryComparisonResult } from "@/lib/services/comparison.service";

interface CompareLibrariesModalProps {
  open: boolean;
  onClose: () => void;
  availableLibraries: LibraryRecord[];
}

export function CompareLibrariesModal({
  open,
  onClose,
  availableLibraries,
}: CompareLibrariesModalProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [comparison, setComparison] = useState<LibraryComparisonResult | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  const effectiveSlugs =
    selectedSlugs.length > 0
      ? selectedSlugs
      : availableLibraries.slice(0, 2).map((l) => l.slug);

  useEffect(() => {
    if (!open || effectiveSlugs.length === 0) return;
    let cancelled = false;
    const run = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/libraries/compare?slugs=${encodeURIComponent(
            effectiveSlugs.join(",")
          )}`
        );
        if (res.ok && !cancelled) {
          setComparison(await res.json());
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, effectiveSlugs.join(",")]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleSlug = (slug: string) => {
    setSelectedSlugs((prev) => {
      const base =
        prev.length > 0 ? prev : availableLibraries.slice(0, 2).map((l) => l.slug);
      if (base.includes(slug)) {
        return base.length > 1 ? base.filter((s) => s !== slug) : base;
      }
      if (base.length >= 4) {
        return [...base.slice(1), slug];
      }
      return [...base, slug];
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Compare UI Libraries"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[86dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-7"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
              <GitCompare className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-pixel text-2xl text-slate-950">
                Compare UI Libraries
              </h2>
              <p className="text-xs text-slate-500">
                Select 2 to 4 libraries from your current results
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Picker chips */}
        <div className="mt-4 flex max-h-28 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-slate-100 bg-[#FAFBFD] p-3">
          {availableLibraries.slice(0, 24).map((lib) => {
            const active = effectiveSlugs.includes(lib.slug);
            return (
              <button
                key={lib.slug}
                type="button"
                onClick={() => toggleSlug(lib.slug)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                }`}
              >
                {lib.name}
              </button>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-5">
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-8 text-center font-mono text-xs text-slate-500">
              Loading comparison matrix...
            </div>
          ) : comparison && comparison.libraries.length > 0 ? (
            <>
              <p className="mb-3 font-mono text-xs text-slate-600">
                {comparison.summary}
              </p>
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#FAFBFD]">
                      <th className="p-3 font-mono text-[11px] text-slate-500 uppercase">
                        Attribute
                      </th>
                      {comparison.libraries.map((lib) => (
                        <th key={lib.slug} className="p-3 font-semibold text-slate-950">
                          <Link
                            href={`/libraries/${lib.slug}`}
                            onClick={onClose}
                            className="hover:text-blue-600"
                          >
                            {lib.name}
                          </Link>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="p-3 font-mono text-slate-500">Pricing</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3 capitalize text-slate-800">
                          {lib.pricing}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-500">Frameworks</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3 text-slate-700">
                          {lib.frameworks.join(", ") || "Not specified"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-500">Styling</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3 text-slate-700">
                          {lib.styling.join(", ") || "Not specified"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-500">Categories</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3 text-slate-700">
                          {lib.categories.join(", ") || "Not specified"}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-500">License</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3 text-slate-700">
                          {lib.license}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3 font-mono text-slate-500">Docs & Repo</td>
                      {comparison.libraries.map((lib) => (
                        <td key={lib.slug} className="p-3">
                          <div className="flex flex-wrap gap-2">
                            {lib.documentation.url ? (
                              <a
                                href={lib.documentation.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                              >
                                Docs <ExternalLink className="h-3 w-3" />
                              </a>
                            ) : (
                              <span className="text-slate-400">No docs</span>
                            )}
                            {lib.github.url && (
                              <a
                                href={lib.github.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-slate-700 hover:underline"
                              >
                                GitHub <ExternalLink className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

