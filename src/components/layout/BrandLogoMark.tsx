import React from "react";
import Image from "next/image";

export function BrandLogoMark({
  className = "h-10 w-10",
}: {
  className?: string;
}) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-[1.04] ${className}`}
    >
      <Image
        src="/brand/uidex-logo.webp"
        alt="uidex logo"
        width={48}
        height={48}
        priority
        className="h-full w-full object-contain drop-shadow-[0_2px_6px_rgba(15,23,42,0.12)]"
      />
    </span>
  );
}
