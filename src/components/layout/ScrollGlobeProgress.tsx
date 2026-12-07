"use client";

import React, { useEffect, useState } from "react";

const PIXEL_DOTS = [
  { x: 14, y: 24 },
  { x: 18, y: 24 },
  { x: 11, y: 20 },
  { x: 15, y: 20 },
  { x: 19, y: 20 },
  { x: 22, y: 20 },
  { x: 9, y: 16 },
  { x: 13, y: 16 },
  { x: 17, y: 16 },
  { x: 21, y: 16 },
  { x: 24, y: 16 },
  { x: 11, y: 12 },
  { x: 15, y: 12 },
  { x: 19, y: 12 },
  { x: 22, y: 12 },
  { x: 14, y: 8 },
  { x: 18, y: 8 },
];

export function ScrollGlobeProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      setProgress(ratio);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const size = 36;
  const strokeWidth = 2.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const pct = Math.round(progress * 100);
  const litCount = Math.round(progress * PIXEL_DOTS.length);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      title={`Scroll progress: ${pct}% (click to return to top)`}
      aria-label={`Page scroll progress ${pct}%, click to scroll to top`}
      className="group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-800/15 bg-[#0B1220] shadow-xs transition-transform duration-200 hover:scale-105"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle dark track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.25)"
          strokeWidth={strokeWidth}
        />

        {/* Cobalt-blue progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#3B82F6"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          className="transition-[stroke-dashoffset] duration-100 ease-out"
        />

        {/* Pixel-dot globe matrix lighting up bottom-to-top with scroll */}
        {PIXEL_DOTS.map((dot, idx) => {
          const isLit = idx < litCount;
          return (
            <rect
              key={`${dot.x}-${dot.y}`}
              x={dot.x}
              y={dot.y}
              width={2.5}
              height={2.5}
              rx={0.5}
              fill={isLit ? (idx % 3 === 0 ? "#93C5FD" : "#3B82F6") : "#334155"}
              className="transition-colors duration-150"
            />
          );
        })}
      </svg>
    </button>
  );
}
