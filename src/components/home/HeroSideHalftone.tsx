"use client";

import React, { useEffect, useRef } from "react";

interface SideDot {
  x: number;
  y: number;
  baseRadius: number;
  baseAlpha: number;
}

function pseudoRandom(x: number, y: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

export function HeroSideHalftone() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dots: SideDot[] = [];
    let rafPending = false;
    let width = 0;
    let height = 0;

    const buildGrid = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      if (width <= 0 || height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const isMobile = width < 768;
      const step = isMobile ? 9 : 7;
      const sideBandWidth = isMobile
        ? Math.min(width * 0.24, 96)
        : Math.min(width * 0.36, 480);

      for (let x = 6; x < width; x += step) {
        const sideDist = Math.min(x, width - x);
        if (sideDist > sideBandWidth) continue;

        // Strong outer density tapering into the center hero content/globe
        const edgeRatio = 1 - sideDist / sideBandWidth;
        const horizMask = Math.pow(edgeRatio, 1.35);

        for (let y = 16; y < height - 16; y += step) {
          const vertNorm = (y - 16) / Math.max(1, height - 32);
          const vertMask = Math.pow(Math.sin(vertNorm * Math.PI), 0.75);
          const mask = horizMask * vertMask;
          if (mask < 0.04) continue;

          // Progressive thinning: dense pack near outer edges, sparse near center/globe
          const keepThreshold = Math.min(
            1,
            horizMask * (isMobile ? 1.05 : 1.45) + 0.08
          );
          if (pseudoRandom(x, y) > keepThreshold) continue;

          const wave =
            0.5 +
            0.34 * Math.sin(x * 0.024 - y * 0.018) +
            0.22 * Math.cos(x * 0.016 + y * 0.024);
          const intensity = Math.max(0, Math.min(1, wave));

          dots.push({
            x,
            y,
            baseRadius:
              (0.45 + Math.pow(intensity, 1.45) * 1.35) * (0.45 + horizMask * 0.75),
            baseAlpha: (0.48 + intensity * 0.46) * mask,
          });
        }
      }
    };

    const draw = () => {
      rafPending = false;
      ctx.clearRect(0, 0, width, height);
      if (!dots.length) return;

      const hoverRadius = 78;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const active = pointerRef.current.active;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let hoverBoost = 0;
        if (active && Math.abs(d.x - px) < hoverRadius && Math.abs(d.y - py) < hoverRadius) {
          const dist = Math.hypot(d.x - px, d.y - py);
          if (dist < hoverRadius) {
            hoverBoost = 1 - dist / hoverRadius;
          }
        }

        const size = (d.baseRadius + hoverBoost * 1.3) * 2.0;
        const alpha = Math.min(1, d.baseAlpha + hoverBoost * 0.45);

        ctx.fillStyle = `rgba(11, 18, 32, ${alpha.toFixed(2)})`;

        ctx.fillRect(
          Math.round(d.x - size / 2),
          Math.round(d.y - size / 2),
          size,
          size
        );
      }
    };

    const scheduleDraw = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
      scheduleDraw();
    };

    const onPointerLeave = () => {
      pointerRef.current = { x: -9999, y: -9999, active: false };
      scheduleDraw();
    };

    const onResize = () => {
      buildGrid();
      scheduleDraw();
    };

    buildGrid();
    draw();

    parent.addEventListener("mousemove", onPointerMove, { passive: true });
    parent.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    return () => {
      parent.removeEventListener("mousemove", onPointerMove);
      parent.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden md:block"
    />
  );
}
