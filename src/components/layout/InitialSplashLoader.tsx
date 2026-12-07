"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export function InitialSplashLoader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const start = performance.now();
    const duration = reducedMotion ? 150 : 950;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setExiting(true);
        window.setTimeout(() => setDone(true), reducedMotion ? 50 : 420);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-label="Loading uidex"
      className={`bg-atlas-grid fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-400 ease-out ${
        exiting
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Subtle cobalt ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Transparent uidex pixel-cube logo without white card */}
        <div className="relative mb-5 flex items-center gap-4">
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 animate-pulse rounded-[2px] bg-blue-600"
          />
          <Image
            src="/brand/uidex-logo.webp"
            alt="uidex"
            width={88}
            height={88}
            priority
            className="h-20 w-20 object-contain drop-shadow-[0_12px_24px_rgba(37,99,235,0.22)] sm:h-24 sm:w-24"
          />
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 animate-pulse rounded-[2px] bg-[#0B1220] [animation-delay:200ms]"
          />
        </div>

        <span className="font-pixel text-5xl tracking-tight text-[#0B1220] sm:text-6xl">
          uidex
        </span>

        {/* Big 0% -> 100% counter */}
        <div className="mt-5 flex items-baseline gap-2">
          <span className="font-pixel text-4xl text-blue-600 tabular-nums sm:text-5xl">
            {progress}%
          </span>
        </div>

        <span className="mt-2 font-mono text-xs tracking-widest text-slate-500 uppercase">
          Indexing UI Universe
        </span>
      </div>
    </div>
  );
}
