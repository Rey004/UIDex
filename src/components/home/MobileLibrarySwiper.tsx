"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { LibraryRecord } from "@/lib/types/library";
import type { DesignSkillRecord } from "@/lib/types/skill";
import { LibraryCard } from "@/components/library/LibraryCard";
import { SkillCard } from "@/components/skills/SkillCard";

export type MixedResourceItem =
  | { id: string; kind: "library"; library: LibraryRecord }
  | { id: string; kind: "skill"; skill: DesignSkillRecord };

interface CardSwiperProps<T extends { id: string }> {
  items: T[];
  label: string;
  renderCard: (item: T) => React.ReactNode;
}

export function CardSwiper<T extends { id: string }>({
  items,
  label,
  renderCard,
}: CardSwiperProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [activePage, setActivePage] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      setCardsPerView(mq.matches ? 3 : 2);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / cardsPerView));
  const safeActivePage = Math.min(activePage, totalPages - 1);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || totalPages <= 1) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
      setActivePage(totalPages - 1);
      return;
    }

    let bestPage = 0;
    let bestDist = Infinity;
    for (let page = 0; page < totalPages; page++) {
      const firstCard = track.children[page * cardsPerView] as
        | HTMLElement
        | undefined;
      if (!firstCard) continue;
      const dist = Math.abs(track.scrollLeft - firstCard.offsetLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestPage = page;
      }
    }
    setActivePage(bestPage);
  }, [cardsPerView, totalPages]);

  const scrollToPage = (pageIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(totalPages - 1, pageIndex));
    const targetCard = track.children[clamped * cardsPerView] as
      | HTMLElement
      | undefined;
    if (!targetCard) return;

    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior: "smooth",
    });
    setActivePage(clamped);
  };

  return (
    <div>
      {/* Responsive Swiper: 2 compact cards on mobile/tablet, 3 cards on desktop */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        aria-label={`${label} carousel`}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1 [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="w-[calc((100%-12px)/2)] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
          >
            {renderCard(item)}
          </div>
        ))}
      </div>

      {/* uidex Pixel-Themed Swiper Controls (Mobile + Desktop) */}
      {totalPages > 1 && (
        <div className="mt-3.5 flex items-center justify-between gap-3 sm:mt-5">
          <div
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800/15 bg-[#0B1220] px-3 py-1.5 shadow-xs"
            role="tablist"
            aria-label={`${label} slides`}
          >
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const isActive = idx === safeActivePage;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${label} slide ${idx + 1} of ${totalPages}`}
                    onClick={() => scrollToPage(idx)}
                    className={`h-1.5 cursor-pointer rounded-[2px] transition-all duration-300 ${
                      isActive
                        ? "w-5 bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.65)]"
                        : "w-1.5 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                );
              })}
            </div>
            <span className="ml-1 border-l border-slate-700/80 pl-2 font-mono text-[10px] font-medium text-slate-300 tabular-nums">
              {String(safeActivePage + 1).padStart(2, "0")}/
              {String(totalPages).padStart(2, "0")}
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToPage(safeActivePage - 1)}
              disabled={safeActivePage === 0}
              aria-label={`Previous ${label}`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xs transition-all hover:border-blue-300 hover:text-blue-600 active:scale-95 disabled:pointer-events-none disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToPage(safeActivePage + 1)}
              disabled={safeActivePage >= totalPages - 1}
              aria-label={`Next ${label}`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-[#0B1220] text-white shadow-2xs transition-all hover:border-blue-500 hover:bg-slate-900 active:scale-95 disabled:pointer-events-none disabled:opacity-35 sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function MobileLibrarySwiper({
  libraries,
  label,
}: {
  libraries: LibraryRecord[];
  label: string;
}) {
  return (
    <CardSwiper
      items={libraries}
      label={label}
      renderCard={(lib) => <LibraryCard library={lib} compactMobile />}
    />
  );
}

export function MobileSkillSwiper({
  skills,
  label,
}: {
  skills: DesignSkillRecord[];
  label: string;
}) {
  return (
    <CardSwiper
      items={skills}
      label={label}
      renderCard={(skill) => <SkillCard skill={skill} compactMobile />}
    />
  );
}

export function MobileMixedResourceSwiper({
  items,
  label,
}: {
  items: MixedResourceItem[];
  label: string;
}) {
  return (
    <CardSwiper
      items={items}
      label={label}
      renderCard={(item) =>
        item.kind === "library" ? (
          <LibraryCard library={item.library} compactMobile />
        ) : (
          <SkillCard skill={item.skill} compactMobile />
        )
      }
    />
  );
}
