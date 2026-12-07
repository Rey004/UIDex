"use client";

import React, { useMemo, useState } from "react";

interface LibraryCoverProps {
  name: string;
  ogImageUrl?: string | null;
  twitterImageUrl?: string | null;
  logoUrl?: string | null;
  categorySymbol?: string;
  size?: "card" | "detail";
  compactMobile?: boolean;
}

function buildCandidates(urls: (string | null | undefined)[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();

  for (const raw of urls) {
    if (!raw || seen.has(raw)) continue;
    seen.add(raw);
    out.push(raw);
    if (raw.startsWith("http://") || raw.startsWith("https://")) {
      const proxied = `/api/image-proxy?url=${encodeURIComponent(raw)}`;
      if (!seen.has(proxied)) {
        seen.add(proxied);
        out.push(proxied);
      }
    }
  }
  return out;
}

export function LibraryCover({
  name,
  ogImageUrl,
  twitterImageUrl,
  logoUrl,
  categorySymbol = "◈",
  size = "card",
  compactMobile = false,
}: LibraryCoverProps) {
  const coverCandidates = useMemo(
    () => buildCandidates([ogImageUrl, twitterImageUrl]),
    [ogImageUrl, twitterImageUrl]
  );
  const logoCandidates = useMemo(() => buildCandidates([logoUrl]), [logoUrl]);

  const [coverAttempt, setCoverAttempt] = useState(0);
  const [logoAttempt, setLogoAttempt] = useState(0);

  const activeCover = coverCandidates[coverAttempt] ?? null;
  const activeLogo = logoCandidates[logoAttempt] ?? null;

  const initials =
    name
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "UI";

  const containerHeightClass =
    size === "detail"
      ? "aspect-[16/9] rounded-2xl border"
      : compactMobile
        ? "h-24 sm:h-40"
        : "h-40";

  if (activeCover) {
    return (
      <div
        className={`relative w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 ${containerHeightClass}`}
      >
        <img
          src={activeCover}
          alt={`${name} preview`}
          referrerPolicy="no-referrer"
          loading={size === "detail" ? "eager" : "lazy"}
          onError={() => setCoverAttempt((prev) => prev + 1)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`bg-atlas-grid-blue relative flex w-full items-center justify-center overflow-hidden border-b border-slate-200/80 ${containerHeightClass}`}
    >
      {/* Subtle corner pixel ticks */}
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 h-1.5 w-1.5 rounded-[1px] bg-blue-300/80"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 font-mono text-[11px] text-blue-400/80"
      >
        {categorySymbol}
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 font-mono text-[10px] tracking-wider text-blue-500/65 uppercase"
      >
        {size === "detail" ? "Curated Resource" : ""}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-[1px] bg-blue-300/80"
      />

      {/* Neutral-blue logo container */}
      <div
        className={`relative flex items-center justify-center border border-blue-200/90 bg-white shadow-[0_4px_16px_rgba(37,99,235,0.08)] transition-transform duration-300 group-hover:scale-105 ${
          size === "detail"
            ? "h-24 w-24 rounded-2xl p-4"
            : compactMobile
              ? "h-11 w-11 rounded-xl p-1.5 sm:h-16 sm:w-16 sm:rounded-2xl sm:p-2.5"
              : "h-16 w-16 rounded-2xl p-2.5"
        }`}
      >
        {activeLogo ? (
          <img
            src={activeLogo}
            alt={`${name} logo`}
            referrerPolicy="no-referrer"
            loading={size === "detail" ? "eager" : "lazy"}
            onError={() => setLogoAttempt((prev) => prev + 1)}
            className="h-full w-full object-contain"
          />
        ) : (
          <span
            className={`font-pixel font-bold text-blue-600 ${
              size === "detail"
                ? "text-3xl"
                : compactMobile
                  ? "text-sm sm:text-xl"
                  : "text-xl"
            }`}
          >
            {initials}
          </span>
        )}
      </div>
    </div>
  );
}
