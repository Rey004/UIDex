"use client";

import React, { useState } from "react";
import { Bookmark, Check, Copy, Download, FileCode2 } from "lucide-react";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

interface SkillDetailActionsProps {
  slug: string;
  name: string;
  markdownContent: string;
}

export function SkillDetailActions({
  slug,
  name,
  markdownContent,
}: SkillDetailActionsProps) {
  const [copied, setCopied] = useState(false);
  const { isSkillBookmarked, toggleSkillBookmark, hydrated } = useUserLibrary();
  const bookmarked = hydrated && isSkillBookmarked(slug);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95"
      >
        {copied ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{copied ? "Copied Instructions" : "Copy SKILL.md"}</span>
      </button>

      <a
        href={`/api/skills/${encodeURIComponent(slug)}/download?format=md`}
        download={`${slug}-SKILL.md`}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-300 hover:text-blue-700"
      >
        <FileCode2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
        <span>Download SKILL.md</span>
      </a>

      <a
        href={`/api/skills/${encodeURIComponent(slug)}/download?format=zip`}
        download={`${slug}-skill.zip`}
        className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0B1220] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-blue-500 hover:bg-slate-900"
      >
        <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
        <span>Download Bundle (.zip)</span>
      </a>

      <button
        type="button"
        onClick={() => toggleSkillBookmark(slug)}
        aria-pressed={bookmarked}
        aria-label={bookmarked ? `Remove ${name} bookmark` : `Bookmark ${name}`}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
          bookmarked
            ? "border-blue-300 bg-blue-50 text-blue-700"
            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
        }`}
      >
        <Bookmark
          className={`h-4 w-4 ${bookmarked ? "fill-blue-600 text-blue-600" : ""}`}
          aria-hidden="true"
        />
        <span>{bookmarked ? "Bookmarked" : "Bookmark Skill"}</span>
      </button>
    </div>
  );
}
