import React from "react";
import Image from "next/image";

export function PixelCubeLoader({
  label = "Indexing UI universe...",
}: {
  label?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="bg-atlas-grid flex min-h-[60vh] w-full flex-col items-center justify-center px-4 py-20"
    >
      <div className="relative flex flex-col items-center">
        {/* Orbiting pixel squares around the uidex cube */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute top-1 left-2 h-2.5 w-2.5 animate-ping rounded-[2px] bg-blue-500/70"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 right-1 h-3 w-3 animate-pulse rounded-[2px] bg-[#0B1220]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-1 h-3 w-3 animate-pulse rounded-[2px] bg-blue-400 [animation-delay:200ms]"
          />
          <span
            aria-hidden="true"
            className="absolute right-2 bottom-1 h-2.5 w-2.5 animate-ping rounded-[2px] bg-blue-600/70 [animation-delay:350ms]"
          />

          {/* Floating uidex pixel cube without white box */}
          <div className="animate-float-slow flex h-16 w-16 items-center justify-center">
            <Image
              src="/brand/uidex-logo.webp"
              alt=""
              width={64}
              height={64}
              className="h-full w-full object-contain drop-shadow-[0_10px_22px_rgba(37,99,235,0.24)]"
            />
          </div>
        </div>

        {/* Pixel equalizer / progress bar */}
        <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 animate-bounce rounded-[2px] bg-[#0B1220] [animation-delay:-0.3s]" />
          <span className="h-2 w-2 animate-bounce rounded-[2px] bg-blue-600 [animation-delay:-0.2s]" />
          <span className="h-2 w-2 animate-bounce rounded-[2px] bg-blue-400 [animation-delay:-0.1s]" />
          <span className="h-2 w-2 animate-bounce rounded-[2px] bg-[#0B1220]" />
          <span className="h-2 w-2 animate-bounce rounded-[2px] bg-blue-600 [animation-delay:0.1s]" />
        </div>

        <p className="font-pixel mt-3 text-lg tracking-tight text-slate-950">
          uidex
        </p>
        <p className="mt-0.5 font-mono text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}
