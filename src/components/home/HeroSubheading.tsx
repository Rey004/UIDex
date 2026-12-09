"use client";

import React, { useEffect, useState } from "react";

function CursorLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 1.5L21 6.7V17.3L12 22.5L3 17.3V6.7L12 1.5Z"
        fill="#0B1220"
      />
      <path
        d="M12 3.4L19.4 7.7L12 12L4.6 7.7L12 3.4Z"
        fill="#334155"
      />
      <path
        d="M12 12L19.4 7.7V16.3L12 20.6V12Z"
        fill="#1E293B"
      />
      <path
        d="M11.6 7.4L16.8 14.8L13.2 14.3L11.6 17.4V7.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function ClaudeLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <g fill="#D97757">
        <rect x="11" y="2" width="2" height="7" rx="1" />
        <rect x="11" y="15" width="2" height="7" rx="1" />
        <rect x="2" y="11" width="7" height="2" rx="1" />
        <rect x="15" y="11" width="7" height="2" rx="1" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(30 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(60 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(120 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(150 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(210 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(240 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(300 12 12)" />
        <rect x="11" y="2" width="2" height="7" rx="1" transform="rotate(330 12 12)" />
      </g>
    </svg>
  );
}

function VsCodeLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M17.6 2.5L21.5 4.4V19.6L17.6 21.5L17.6 2.5Z"
        fill="#1F9CF0"
      />
      <path
        d="M17.6 2.5L7.6 11.6L3.6 8.6L2 9.5V14.5L3.6 15.4L7.6 12.4L17.6 21.5V16.6L11.2 12L17.6 7.4V2.5Z"
        fill="#007ACC"
      />
      <path
        d="M17.6 16.6L11.2 12L7.6 14.6L17.6 21.5V16.6Z"
        fill="#0065A9"
      />
    </svg>
  );
}

function WindsurfLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 17.5C7.2 17.5 8.8 11.5 11.8 11.5C13.9 11.5 14.9 14.5 17 14.5C18.6 14.5 19.6 13.2 20.5 12"
        stroke="#09B6A2"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M3.5 12.5C6.5 12.5 8.2 6.5 11.5 6.5C13.8 6.5 15 9.5 17.2 9.5C18.8 9.5 19.8 8.2 20.5 7"
        stroke="#069484"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AntigravityLogo({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 2.5L20.5 19.5H16L12 11.2L8 19.5H3.5L12 2.5Z" fill="#2563EB" />
      <path d="M12 2.5L20.5 19.5H16L12 11.2V2.5Z" fill="#1D4ED8" />
      <circle cx="12" cy="18" r="2.1" fill="#0B1220" />
    </svg>
  );
}

const AI_CLIENTS = [
  { name: "Cursor", Logo: CursorLogo },
  { name: "Claude Code", Logo: ClaudeLogo },
  { name: "VS Code", Logo: VsCodeLogo },
  { name: "Claude Desktop", Logo: ClaudeLogo },
  { name: "Windsurf", Logo: WindsurfLogo },
  { name: "Antigravity", Logo: AntigravityLogo },
] as const;

export function HeroSubheading() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let swapTimeout: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setVisible(false);
      swapTimeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % AI_CLIENTS.length);
        setVisible(true);
      }, 240);
    }, 2200);

    return () => {
      clearInterval(interval);
      if (swapTimeout) clearTimeout(swapTimeout);
    };
  }, []);

  const current = AI_CLIENTS[index];
  const ClientLogo = current.Logo;

  return (
    <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
      Discover{" "}
      <span className="rounded-md bg-slate-900/5 px-1.5 py-0.5 font-semibold text-slate-900">
        UI libraries
      </span>
      , grab reusable{" "}
      <span className="rounded-md bg-blue-50 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-blue-700">
        SKILL.md
      </span>{" "}
      packs, and connect{" "}
      <span className="rounded-md bg-slate-900/5 px-1.5 py-0.5 font-semibold text-slate-900">
        UIDEX MCP
      </span>{" "}
      inside{" "}
      <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/90 bg-blue-50/90 px-2 py-0.5 align-baseline font-mono text-[0.88em] font-semibold text-blue-700 shadow-2xs">
        <span
          className={`inline-flex items-center gap-1.5 transition-all duration-300 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "-translate-y-1.5 opacity-0"
          }`}
        >
          <ClientLogo className="h-3.5 w-3.5 shrink-0" />
          <span>{current.name}</span>
        </span>
      </span>
      .
    </p>
  );
}
