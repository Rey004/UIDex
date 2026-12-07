"use client";

import React, { useMemo, useState } from "react";

interface LibraryLogoBadgeProps {
  name: string;
  logoUrl?: string | null;
  size?: "sm" | "lg";
}

function buildLogoCandidates(logoUrl?: string | null): string[] {
  if (!logoUrl) return [];
  const list = [logoUrl];
  if (logoUrl.startsWith("http://") || logoUrl.startsWith("https://")) {
    list.push(`/api/image-proxy?url=${encodeURIComponent(logoUrl)}`);
  }
  return list;
}

export function LibraryLogoBadge({
  name,
  logoUrl,
  size = "sm",
}: LibraryLogoBadgeProps) {
  const candidates = useMemo(() => buildLogoCandidates(logoUrl), [logoUrl]);
  const [attempt, setAttempt] = useState(0);

  const initials =
    name
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "UI";

  const activeSrc = candidates[attempt] ?? null;

  const boxClass =
    size === "lg"
      ? "h-14 w-14 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xs"
      : "h-6 w-6 rounded-md border border-slate-200 bg-white p-0.5";

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden ${boxClass}`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={size === "lg" ? `${name} logo` : ""}
          referrerPolicy="no-referrer"
          onError={() => setAttempt((prev) => prev + 1)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span
          className={`font-pixel font-bold text-blue-600 ${
            size === "lg" ? "text-xl" : "text-[10px]"
          }`}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
