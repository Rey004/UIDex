import React from "react";
import Image from "next/image";
import { ArrowUpRight, Megaphone, Plus } from "lucide-react";

const X_ADMIN_URL = "https://x.com/Revanshu04";

const HERO_SLOT_NUMBERS = Array.from({ length: 10 }, (_, idx) =>
  String(idx + 1).padStart(2, "0")
);

const DIRECTORY_SLOT_NUMBERS = Array.from({ length: 5 }, (_, idx) =>
  String(idx + 1).padStart(2, "0")
);

function XLogoIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function AdminXContactButton({ compact = false }: { compact?: boolean }) {
  return (
    <a
      href={X_ADMIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex shrink-0 items-center border border-slate-800 bg-[#0B1220] text-white transition-all hover:border-blue-500 hover:bg-blue-600 active:scale-95 ${
        compact
          ? "gap-1.5 rounded-xl py-0.5 pr-2 pl-0.5 text-[10.5px] sm:py-1 sm:pr-2.5 sm:pl-1 sm:text-[11px]"
          : "gap-2 rounded-xl py-1.5 pr-3 pl-1.5 text-xs"
      }`}
    >
      <Image
        src="/brand/revanshu-x.jpg"
        alt="Revanshu04 X profile"
        width={26}
        height={26}
        className={
          compact
            ? "h-5 w-5 rounded-lg object-cover ring-1 ring-blue-400/60"
            : "h-6 w-6 rounded-lg object-cover ring-1 ring-blue-400/60"
        }
      />
      <XLogoIcon className="h-3 w-3 shrink-0" />
      <span className="font-mono font-semibold">@Revanshu04</span>
      <ArrowUpRight className="h-3 w-3 text-blue-300" aria-hidden="true" />
    </a>
  );
}

function OfferCornerRibbon({ size = "md" }: { size?: "xs" | "md" }) {
  return (
    <span
      aria-label="Special Offer"
      className={
        size === "xs"
          ? "pointer-events-none absolute top-[6px] -right-[16px] z-10 w-[52px] rotate-45 bg-blue-600 py-[1.5px] text-center font-mono text-[6px] leading-none font-bold tracking-wider text-white uppercase shadow-xs sm:top-[7px] sm:-right-[17px] sm:w-[56px] sm:text-[6.5px]"
          : "pointer-events-none absolute top-[11px] -right-[28px] z-10 w-24 rotate-45 bg-blue-600 py-[2px] text-center font-mono text-[8px] leading-none font-bold tracking-wider text-white uppercase shadow-xs"
      }
    >
      OFFER
    </span>
  );
}

export function HeroSponsorSlot() {
  return (
    <div className="relative z-30 mx-auto mt-3 -mb-18 w-full max-w-[308px] sm:mt-4 sm:-mb-24 sm:max-w-2xl">
      <div className="relative overflow-hidden rounded-xl border border-dashed border-blue-300/90 bg-white/20 p-2.5 shadow-[0_14px_34px_-14px_rgba(37,99,235,0.2)] backdrop-blur-[2px] sm:rounded-2xl sm:p-3.5">
        {/* Corner pixel tick */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-1.5 w-1.5 rounded-[1px] bg-blue-500"
        />

        {/* Header Row: wraps cleanly on mobile so "Sponsor Slot Available" is never truncated */}
        <div className="flex flex-col items-center justify-between gap-1.5 sm:flex-row sm:gap-3">
          <div className="flex flex-col items-center gap-1 text-center sm:items-start sm:text-left">
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0B1220] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider whitespace-nowrap text-blue-300 uppercase sm:text-[10px]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-[1px] bg-blue-400" />
                Sponsor Slot Available
              </span>
              <span className="inline-flex shrink-0 items-center rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold whitespace-nowrap text-blue-700 sm:text-[9.5px]">
                20 Slots Open
              </span>
            </div>
            <span className="text-[10px] leading-snug font-medium text-slate-600 sm:text-[11px]">
              Hero &amp; directory sponsored slots are available (10 Hero · 10
              Directory) · Claim on X
            </span>
          </div>

          <AdminXContactButton compact />
        </div>

        {/* 10 Small Square Boxes inside Hero Slot Box (5x2 mobile, 10x1 desktop) */}
        <div className="mt-2 grid grid-cols-5 gap-1.5 sm:mt-3 sm:grid-cols-10 sm:gap-2">
          {HERO_SLOT_NUMBERS.map((slotNo, idx) => {
            const isOffer = idx < 3;
            return (
              <a
                key={slotNo}
                href={X_ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                title={
                  isOffer
                    ? `Claim Offer Hero Slot ${slotNo} via @Revanshu04`
                    : `Claim Hero Slot ${slotNo} via @Revanshu04`
                }
                className={`bg-atlas-grid-blue group relative flex aspect-square flex-col items-center justify-center gap-0.5 overflow-hidden rounded-lg border border-dashed p-0.5 text-center transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-2xs sm:gap-1 sm:rounded-xl sm:p-1 ${
                  isOffer ? "border-blue-400/95" : "border-blue-300/85"
                }`}
              >
                {isOffer && <OfferCornerRibbon size="xs" />}
                <Plus
                  className="h-2.5 w-2.5 text-blue-500 transition-transform duration-200 group-hover:rotate-90 sm:h-3.5 sm:w-3.5"
                  aria-hidden="true"
                />
                <span className="font-mono text-[8px] leading-none font-semibold text-slate-600 group-hover:text-blue-700 sm:text-[9px]">
                  #{slotNo}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function HomepageSponsorSlots() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xs sm:p-7">
        {/* Container Header */}
        <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
              <Megaphone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-pixel text-xl text-slate-950 sm:text-3xl">
                  Hero Sponsored Slots
                </h2>
                <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700">
                  10 OPEN
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Dedicated hero &amp; homepage placements (Library &amp; Skills
                directory pages have separate slots). Contact admin on X to
                claim.
              </p>
            </div>
          </div>

          <AdminXContactButton />
        </div>

        {/* 10 Empty Slot Containers with Corner OFFER Ribbon on Slots 01-03 */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 md:grid-cols-5">
          {HERO_SLOT_NUMBERS.map((slotNo, idx) => {
            const isOffer = idx < 3;
            return (
              <a
                key={slotNo}
                href={X_ADMIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-atlas-grid-blue group relative flex min-h-[118px] flex-col justify-between overflow-hidden rounded-2xl border border-dashed p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-[0_10px_24px_-12px_rgba(37,99,235,0.25)] ${
                  isOffer ? "border-blue-400/95" : "border-blue-300/90"
                }`}
              >
                {isOffer && <OfferCornerRibbon size="md" />}

                <div className="flex items-center justify-between gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#0B1220] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                    <span className="h-1.5 w-1.5 rounded-[1px] bg-blue-400" />
                    SLOT {slotNo}
                  </span>
                </div>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-pixel text-base leading-tight text-slate-900 transition-colors group-hover:text-blue-600">
                      Available
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                      Claim via X
                    </p>
                  </div>
                  <Plus
                    className="h-3.5 w-3.5 shrink-0 text-blue-500 transition-transform duration-200 group-hover:rotate-90"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function DirectorySponsorSlots({
  variant,
}: {
  variant: "libraries" | "skills";
}) {
  const isLibraries = variant === "libraries";
  const prefix = isLibraries ? "LIB" : "SKL";
  const title = isLibraries
    ? "Library Directory Slots"
    : "Skills Directory Slots";

  return (
    <div className="mt-4 rounded-xl border border-dashed border-blue-300/90 bg-white/90 p-2 shadow-2xs sm:mt-5 sm:rounded-2xl sm:p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-600 sm:h-7 sm:w-7 sm:rounded-lg">
            <Megaphone className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-900 uppercase sm:text-[11px]">
              {title}
            </span>
            <span className="rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-blue-700">
              5 OPEN
            </span>
            <span className="hidden text-[11px] text-slate-500 md:inline">
              Separate from Hero slots · Claim on X
            </span>
          </div>
        </div>

        <AdminXContactButton compact />
      </div>

      {/* 5 Compact Single-Row Directory Slots (5 cols on mobile & desktop) */}
      <div className="mt-2 grid grid-cols-5 gap-1.5 sm:gap-2">
        {DIRECTORY_SLOT_NUMBERS.map((slotNo, idx) => {
          const isOffer = idx < 3;
          return (
            <a
              key={slotNo}
              href={X_ADMIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={
                isOffer
                  ? `Claim Offer ${prefix} ${slotNo} via @Revanshu04`
                  : `Claim ${prefix} ${slotNo} via @Revanshu04`
              }
              className={`bg-atlas-grid-blue group relative flex h-10 flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed px-1 text-center transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white hover:shadow-2xs sm:h-12 sm:flex-row sm:justify-between sm:rounded-xl sm:px-2.5 sm:text-left ${
                isOffer ? "border-blue-400/95" : "border-blue-300/85"
              }`}
            >
              {isOffer && <OfferCornerRibbon size="xs" />}

              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="inline-flex items-center gap-1 rounded bg-[#0B1220] px-1 py-0.5 font-mono text-[7.5px] leading-none font-semibold text-blue-300 sm:px-1.5 sm:text-[9px]">
                  <span className="hidden h-1 w-1 rounded-[1px] bg-blue-400 sm:inline-block" />
                  {prefix} {slotNo}
                </span>
                <span className="hidden text-[11px] font-medium text-slate-700 group-hover:text-blue-600 lg:inline">
                  Available
                </span>
              </div>

              <Plus
                className="mt-0.5 h-2.5 w-2.5 shrink-0 text-blue-500 transition-transform duration-200 group-hover:rotate-90 sm:mt-0 sm:h-3 sm:w-3"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </div>
  );
}
