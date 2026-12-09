"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface HalftoneNode {
  lat: number;
  lon: number;
  intensity: number;
  isDarkRidge: boolean;
  isBeacon: boolean;
}

function buildHalftoneNodes(): HalftoneNode[] {
  const nodes: HalftoneNode[] = [];
  const totalPoints = 14000;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < totalPoints; i++) {
    // Tight uniform Fibonacci sphere distribution matching side pixel spacing
    const y = 1 - (i / (totalPoints - 1)) * 2;
    const lat = Math.asin(y);
    const lon = (i * goldenAngle) % (Math.PI * 2);

    // Wave orientation & frequency harmonized with HeroSideHalftone
    const raw =
      0.5 +
      0.34 * Math.sin(lat * 3.6 - lon * 2.4) +
      0.22 * Math.cos(lat * 2.8 + lon * 3.6);

    const intensity = Math.max(0, Math.min(1, raw));
    const ridgeWave = Math.sin(lat * 2.6 - lon * 2.1);
    const isDarkRidge = ridgeWave > 0.05;
    const isBeacon =
      intensity > 0.87 && (i === 1400 || i === 2800 || i === 4200);

    nodes.push({ lat, lon, intensity, isDarkRidge, isBeacon });
  }

  return nodes;
}

export function DigitalPlanet({
  totalCount,
  skillCount = 0,
}: {
  totalCount: number;
  skillCount?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{
    x: number;
    y: number;
    active: boolean;
    nx: number;
    ny: number;
  }>({
    x: -9999,
    y: -9999,
    active: false,
    nx: 0,
    ny: 0,
  });
  const [hoveredSector, setHoveredSector] = useState<string>("Global UI Index");

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = buildHalftoneNodes();
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let isVisible = true;
    let frameId = 0;
    let rotation = 0.5;
    let pulsePhase = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width <= 0 || height <= 0) return;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = Math.min(width * 0.48, 460);
      const cx = width / 2;
      const cy = radius + 16;

      // Soft light-theme atmospheric glow
      const outerGlow = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.85,
        cx,
        cy,
        radius * 1.18
      );
      outerGlow.addColorStop(0, "rgba(219, 234, 254, 0.58)");
      outerGlow.addColorStop(0.55, "rgba(239, 246, 255, 0.22)");
      outerGlow.addColorStop(1, "rgba(250, 251, 253, 0)");
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Clean light sphere body with softer, lower-opacity blue outer edges
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.2,
        cy - radius * 0.45,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "#FFFFFF");
      sphereGrad.addColorStop(0.62, "#F8FAFF");
      sphereGrad.addColorStop(0.84, "rgba(219, 234, 254, 0.72)");
      sphereGrad.addColorStop(0.95, "rgba(147, 197, 253, 0.52)");
      sphereGrad.addColorStop(1, "rgba(59, 130, 246, 0.36)");

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(37, 99, 235, 0.22)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const tiltX = 0.28 + pointerRef.current.ny * 0.12;
      const cosTilt = Math.cos(tiltX);
      const sinTilt = Math.sin(tiltX);
      const hoverRadius = 72;

      for (const node of nodes) {
        const lon = node.lon + rotation + pointerRef.current.nx * 0.25;
        const x0 = Math.cos(node.lat) * Math.cos(lon);
        const y0 = Math.sin(node.lat);
        const z0 = Math.cos(node.lat) * Math.sin(lon);

        const y1 = y0 * cosTilt - z0 * sinTilt;
        const z1 = y0 * sinTilt + z0 * cosTilt;

        if (z1 <= 0.03) continue;

        const px = cx + x0 * radius * 0.965;
        const py = cy - y1 * radius * 0.965;
        if (py > height + 10) continue;

        const depth = Math.max(0, Math.min(1, z1));

        // Interactive cursor proximity wave swell
        let hoverBoost = 0;
        if (pointerRef.current.active) {
          const dx = px - pointerRef.current.x;
          const dy = py - pointerRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < hoverRadius) {
            hoverBoost = 1 - dist / hoverRadius;
          }
        }

        // Square halftone sizing harmonized with side pattern density
        const wavePower = Math.pow(node.intensity, 1.45);
        const dotRadius =
          (0.45 + wavePower * 1.7) * (0.55 + depth * 0.55) + hoverBoost * 1.45;

        if (node.isBeacon) {
          const pulse = 0.5 + 0.5 * Math.sin(pulsePhase);
          const haloSize = (7.5 + pulse * 4.5 + hoverBoost * 3) * 1.8;
          ctx.fillStyle = `rgba(37, 99, 235, ${(0.28 - pulse * 0.14).toFixed(2)})`;
          ctx.fillRect(px - haloSize / 2, py - haloSize / 2, haloSize, haloSize);

          const beaconSize = (dotRadius + 0.8) * 1.9;
          ctx.fillStyle = "#2563EB";
          ctx.fillRect(px - beaconSize / 2, py - beaconSize / 2, beaconSize, beaconSize);
          continue;
        }

        if (hoverBoost > 0.18) {
          ctx.fillStyle =
            hoverBoost > 0.55
              ? "#2563EB"
              : `rgba(29, 78, 216, ${(0.72 + hoverBoost * 0.28).toFixed(2)})`;
        } else {
          const alpha = (0.22 + wavePower * 0.74) * (0.45 + depth * 0.55);
          if (node.isDarkRidge && wavePower > 0.36) {
            // Near-black (#0B1220) halftone ridges
            ctx.fillStyle = `rgba(11, 18, 32, ${alpha.toFixed(2)})`;
          } else if (wavePower > 0.42) {
            // Primary website cobalt blue (#2563EB) halftone crests
            ctx.fillStyle = `rgba(37, 99, 235, ${alpha.toFixed(2)})`;
          } else {
            // Subtle slate-blue micro dots in calm regions
            ctx.fillStyle = `rgba(59, 130, 246, ${(alpha * 0.8).toFixed(2)})`;
          }
        }

        const sqSize = dotRadius * 1.85;
        ctx.fillRect(px - sqSize / 2, py - sqSize / 2, sqSize, sqSize);
      }
    };

    const tick = () => {
      if (isVisible && !reducedMotion) {
        rotation += 0.0022;
        pulsePhase += 0.06;
        draw();
      } else if (reducedMotion) {
        draw();
        return;
      }
      frameId = window.requestAnimationFrame(tick);
    };

    draw();
    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        pointerRef.current = {
          x,
          y,
          active: true,
          nx: (x / rect.width - 0.5) * 2,
          ny: (y / rect.height - 0.5) * 2,
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = {
          x: -9999,
          y: -9999,
          active: false,
          nx: 0,
          ny: 0,
        };
      }}
      className="relative z-10 mx-auto mt-0 h-[270px] w-full max-w-6xl overflow-hidden sm:h-[350px]"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive blue halftone wave globe representing global UI libraries"
        className="block h-full w-full cursor-crosshair"
      />

      {/* Smooth bottom fade into page background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-b from-transparent via-[#FAFBFD]/85 to-[#FAFBFD]"
      />

      {/* Subtle status pill */}
      <div className="absolute bottom-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-xl border border-slate-800/90 bg-[#0B1220] px-3 py-1 whitespace-nowrap text-white shadow-sm">
        <span className="h-2 w-2 shrink-0 rounded-[2px] bg-blue-500" />
        <span className="hidden font-mono text-[11px] font-medium text-slate-200 sm:inline">
          {hoveredSector}
        </span>
        <span className="hidden text-slate-600 sm:inline">·</span>
        <span className="font-mono text-[11px] text-blue-400">
          {totalCount} libraries · {skillCount} skills
        </span>
      </div>
    </div>
  );
}
