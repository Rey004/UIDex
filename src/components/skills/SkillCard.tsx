"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Cpu } from "lucide-react";
import {
  getSkillCategoryMeta,
  type DesignSkillRecord,
} from "@/lib/types/skill";
import { useUserLibrary } from "@/components/providers/UserLibraryProvider";

interface SkillCardProps {
  skill: DesignSkillRecord;
  compactMobile?: boolean;
}

interface CoverVisualTheme {
  surfaceClass: string;
  pillClass: string;
  versionClass: string;
  compatClass: string;
}

function getCategoryTheme(category: string): CoverVisualTheme {
  switch (category) {
    case "landing-page-design":
    case "responsive-design":
    case "forms-input-design":
    case "accessibility":
      return {
        surfaceClass:
          "bg-atlas-grid-blue border-slate-200/80 bg-[#F4F8FF]",
        pillClass:
          "border-blue-200 bg-white/95 text-blue-700 shadow-2xs",
        versionClass:
          "border-slate-200 bg-white/95 text-slate-600",
        compatClass: "text-slate-500",
      };
    default:
      return {
        surfaceClass:
          "border-slate-800 bg-[#0B1220] bg-[linear-gradient(to_right,rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:16px_16px]",
        pillClass:
          "border-blue-500/30 bg-slate-900/90 text-blue-300",
        versionClass:
          "border-slate-700/80 bg-slate-900/85 text-slate-300",
        compatClass: "text-slate-400",
      };
  }
}

function CategoryCoverPreview({
  category,
  symbol,
  compactMobile,
}: {
  category: string;
  symbol: string;
  compactMobile: boolean;
}) {
  switch (category) {
    case "dashboard-design":
      return (
        <div
          aria-hidden="true"
          className={`flex flex-col justify-between rounded-xl border border-blue-500/35 bg-slate-900/90 p-2 shadow-[0_8px_22px_-6px_rgba(37,99,235,0.45)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 w-16 sm:h-16 sm:w-24 sm:p-2.5" : "h-16 w-24 p-2.5"
          }`}
        >
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-5 rounded-[1px] bg-blue-500" />
            <span className="h-1.5 w-3 rounded-[1px] bg-slate-700" />
          </div>
          <div className="grid grid-cols-4 items-end gap-1 pt-1">
            <span className="h-2.5 rounded-[1px] bg-blue-500/45" />
            <span className="h-4 rounded-[1px] bg-blue-400/75" />
            <span className="h-3 rounded-[1px] bg-blue-500/60" />
            <span className="h-5 rounded-[1px] bg-blue-500" />
          </div>
        </div>
      );

    case "landing-page-design":
      return (
        <div
          aria-hidden="true"
          className={`flex flex-col items-center justify-center gap-1 rounded-xl border border-blue-200 bg-white p-2 shadow-[0_6px_18px_rgba(37,99,235,0.12)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 w-16 sm:h-16 sm:w-24 sm:p-2.5" : "h-16 w-24 p-2.5"
          }`}
        >
          <span className="h-1.5 w-10 rounded-full bg-slate-900" />
          <span className="h-1 w-7 rounded-full bg-slate-300" />
          <span className="mt-0.5 h-2.5 w-8 rounded bg-blue-600" />
        </div>
      );

    case "typography":
      return (
        <div
          aria-hidden="true"
          className={`relative flex items-center justify-center rounded-xl border border-blue-500/40 bg-slate-900/90 px-3 shadow-[0_8px_22px_-6px_rgba(37,99,235,0.45)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 min-w-14 sm:h-16 sm:min-w-20" : "h-16 min-w-20"
          }`}
        >
          <span className="font-pixel text-xl tracking-tight text-white sm:text-3xl">
            Aa
          </span>
          <span className="ml-1.5 hidden flex-col gap-0.5 border-l border-blue-500/35 pl-1.5 font-mono text-[7px] text-blue-300 sm:flex">
            <span>H1</span>
            <span>1.6</span>
          </span>
        </div>
      );

    case "responsive-design":
      return (
        <div
          aria-hidden="true"
          className="relative flex items-end gap-1 transition-transform duration-300 group-hover:scale-105"
        >
          <div
            className={`flex flex-col gap-1 rounded-lg border border-blue-300 bg-white p-1.5 shadow-xs ${
              compactMobile ? "h-10 w-12 sm:h-14 sm:w-18" : "h-14 w-18"
            }`}
          >
            <span className="h-1 w-full rounded-[1px] bg-blue-100" />
            <div className="grid flex-1 grid-cols-2 gap-1">
              <span className="rounded-[2px] bg-blue-500/20" />
              <span className="rounded-[2px] bg-slate-100" />
            </div>
          </div>
          <div
            className={`-ml-2 flex flex-col gap-0.5 rounded-md border border-blue-600 bg-[#0B1220] p-1 shadow-sm ${
              compactMobile ? "h-7 w-4 sm:h-10 sm:w-6" : "h-10 w-6"
            }`}
          >
            <span className="h-1 w-full rounded-[1px] bg-blue-400" />
            <span className="flex-1 rounded-[1px] bg-slate-800" />
          </div>
        </div>
      );

    case "micro-interactions":
      return (
        <div
          aria-hidden="true"
          className={`flex items-center justify-center rounded-xl border border-blue-500/40 bg-slate-900/90 p-2 shadow-[0_8px_22px_-6px_rgba(37,99,235,0.45)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 w-16 sm:h-16 sm:w-24" : "h-16 w-24"
          }`}
        >
          <svg viewBox="0 0 64 32" className="h-full w-full overflow-visible">
            <path
              d="M4 26 C 20 26, 22 6, 60 6"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="4" cy="26" r="2.8" fill="#2563EB" />
            <circle cx="60" cy="6" r="2.8" fill="#FFFFFF" />
          </svg>
        </div>
      );

    case "forms-input-design":
      return (
        <div
          aria-hidden="true"
          className={`flex flex-col justify-center gap-1 rounded-xl border border-blue-200 bg-white px-2.5 py-2 shadow-[0_6px_18px_rgba(37,99,235,0.12)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 w-18 sm:h-16 sm:w-26" : "h-16 w-26"
          }`}
        >
          <span className="h-1 w-6 rounded-full bg-slate-400" />
          <div className="flex items-center justify-between rounded border border-blue-500 bg-blue-50/40 px-1.5 py-1 ring-2 ring-blue-500/15">
            <span className="h-1 w-8 rounded-full bg-slate-700" />
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          </div>
        </div>
      );

    case "accessibility":
      return (
        <div
          aria-hidden="true"
          className={`flex flex-col items-center justify-center gap-1 rounded-xl border-2 border-blue-600 bg-white px-2.5 shadow-[0_0_0_3px_rgba(37,99,235,0.16)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-10 sm:h-14" : "h-14"
          }`}
        >
          <span className="font-mono text-[10px] font-bold tracking-wider text-slate-950 sm:text-xs">
            WCAG AA
          </span>
          <span className="rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[7px] font-semibold text-white sm:text-[8px]">
            TAB FOCUS
          </span>
        </div>
      );

    case "design-systems":
    default:
      return (
        <div
          aria-hidden="true"
          className={`flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-slate-900/90 px-2.5 shadow-[0_8px_22px_-6px_rgba(37,99,235,0.45)] transition-transform duration-300 group-hover:scale-105 ${
            compactMobile ? "h-11 sm:h-16" : "h-16"
          }`}
        >
          <span className="h-4 w-4 rounded border border-white/20 bg-blue-600 sm:h-6 sm:w-6" />
          <span className="h-4 w-4 rounded border border-white/20 bg-white sm:h-6 sm:w-6" />
          <span className="flex h-4 w-4 items-center justify-center rounded border border-blue-400/40 bg-slate-800 font-mono text-[9px] text-blue-300 sm:h-6 sm:w-6 sm:text-xs">
            {symbol}
          </span>
        </div>
      );
  }
}

export function SkillCard({ skill, compactMobile = false }: SkillCardProps) {
  const { isSkillBookmarked, toggleSkillBookmark, hydrated } = useUserLibrary();
  const bookmarked = hydrated && isSkillBookmarked(skill.slug);
  const catMeta = getSkillCategoryMeta(skill.category);
  const coverHeightClass = compactMobile ? "h-24 sm:h-40" : "h-40";
  const theme = getCategoryTheme(skill.category);

  return (
    <Link
      href={`/skills/${skill.slug}`}
      className={`group flex h-full flex-col overflow-hidden border border-slate-200/90 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_10px_28px_-12px_rgba(37,99,235,0.18)] ${
        compactMobile ? "rounded-xl sm:rounded-2xl" : "rounded-2xl"
      }`}
    >
      {/* Category-Specific Blueprint Cover (matches LibraryCover proportions) */}
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden border-b ${theme.surfaceClass} ${coverHeightClass}`}
      >
        {/* Top-left SKILL.md pill */}
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[8.5px] font-semibold sm:top-3 sm:left-3 sm:px-2 sm:text-[10px] ${theme.pillClass}`}
        >
          <Cpu className="h-2.5 w-2.5 text-blue-500" aria-hidden="true" />
          <span>SKILL.md</span>
        </span>

        {/* Top-right version pill */}
        <span
          className={`absolute top-2.5 right-2.5 rounded-md border px-1.5 py-0.5 font-mono text-[8.5px] font-medium sm:top-3 sm:right-3 sm:text-[10px] ${theme.versionClass}`}
        >
          v{skill.version}
        </span>

        {/* Varied Category Preview Visual */}
        <CategoryCoverPreview
          category={skill.category}
          symbol={catMeta?.symbol ?? "◈"}
          compactMobile={compactMobile}
        />

        {/* Bottom-left compatible agents hint */}
        {skill.compatibility.length > 0 && (
          <span
            className={`absolute bottom-2.5 left-3 truncate font-mono text-[9.5px] ${theme.compatClass} ${
              compactMobile ? "hidden sm:inline" : ""
            }`}
          >
            {skill.compatibility.slice(0, 2).join(" · ")}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-2.5 hidden h-1.5 w-1.5 rounded-[1px] bg-blue-500/70 sm:block"
        />
      </div>

      <div
        className={`flex flex-1 flex-col ${
          compactMobile ? "p-2.5 sm:p-4" : "p-4"
        }`}
      >
        {/* Title Row + Bookmark */}
        <div className="flex items-start justify-between gap-1.5 sm:gap-2">
          <div className="min-w-0">
            <h3
              className={`truncate font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-blue-600 ${
                compactMobile ? "text-[13px] sm:text-base" : "text-base"
              }`}
            >
              {skill.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleSkillBookmark(skill.slug);
            }}
            aria-label={
              bookmarked
                ? `Remove ${skill.name} from bookmarks`
                : `Bookmark ${skill.name}`
            }
            aria-pressed={bookmarked}
            className={`inline-flex shrink-0 items-center justify-center rounded-lg border transition-colors ${
              compactMobile ? "h-6 w-6 sm:h-8 sm:w-8" : "h-8 w-8"
            } ${
              bookmarked
                ? "border-blue-200 bg-blue-50 text-blue-600"
                : "border-slate-200 bg-white text-slate-400 hover:border-blue-200 hover:bg-blue-50/50 hover:text-blue-600"
            }`}
          >
            <Bookmark
              className={`${
                compactMobile ? "h-3 w-3 sm:h-4 sm:w-4" : "h-4 w-4"
              } ${bookmarked ? "fill-blue-600" : ""}`}
            />
          </button>
        </div>

        {/* Description */}
        <p
          className={`line-clamp-2 flex-1 text-slate-600 ${
            compactMobile
              ? "mt-1.5 text-[11px] leading-snug sm:mt-2 sm:text-sm sm:leading-relaxed"
              : "mt-2 text-sm leading-relaxed"
          }`}
        >
          {skill.description}
        </p>

        {/* Bottom Category + Tags + Inspect Row (mirrors LibraryCard) */}
        <div
          className={`flex items-center justify-between gap-1.5 border-t border-slate-100 sm:gap-2 ${
            compactMobile ? "mt-2.5 pt-2 sm:mt-4 sm:pt-3" : "mt-4 pt-3"
          }`}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            <span
              className={`truncate rounded-md bg-blue-50/90 font-medium text-blue-700 ${
                compactMobile
                  ? "max-w-[78px] px-1.5 py-0.5 text-[10px] sm:max-w-none sm:px-2 sm:text-[11px]"
                  : "px-2 py-0.5 text-[11px]"
              }`}
            >
              {catMeta?.shortLabel ?? skill.category}
            </span>
            {skill.tags.slice(0, 1).map((tag) => (
              <span
                key={tag}
                className={`rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 ${
                  compactMobile ? "hidden sm:inline-flex" : ""
                }`}
              >
                #{tag}
              </span>
            ))}
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white font-medium text-slate-700 transition-colors group-hover:border-blue-300 group-hover:bg-blue-50/60 group-hover:text-blue-700 ${
              compactMobile
                ? "px-1.5 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px]"
                : "px-2.5 py-1 text-[11px]"
            }`}
          >
            <span>Inspect</span>
            <ArrowUpRight
              className={compactMobile ? "h-2.5 w-2.5 sm:h-3 sm:w-3" : "h-3 w-3"}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
