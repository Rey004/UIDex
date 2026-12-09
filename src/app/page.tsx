import React, { Suspense } from "react";
import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { ArrowRight, Flame, Gem, Clock } from "lucide-react";
import { getHomepageDiscoveryData } from "@/lib/services/library.service";
import { queryPublishedSkills } from "@/lib/services/skill.service";
import type { LibraryRecord } from "@/lib/types/library";
import type { DesignSkillRecord } from "@/lib/types/skill";
import { HeroSearchBar } from "@/components/home/HeroSearchBar";
import { HeroSubheading } from "@/components/home/HeroSubheading";
import { DigitalPlanet } from "@/components/home/DigitalPlanet";
import { HeroSideHalftone } from "@/components/home/HeroSideHalftone";
import {
  MobileLibrarySwiper,
  MobileMixedResourceSwiper,
  type MixedResourceItem,
} from "@/components/home/MobileLibrarySwiper";
import {
  HeroSponsorSlot,
  HomepageSponsorSlots,
} from "@/components/home/SponsorSlots";
import {
  ExploreDualSplitSection,
  HomeMcpFeatureSection,
} from "@/components/home/HomeExploreAndMcpShowcase";
import { RecentlyViewedStrip } from "@/components/library/RecentlyViewedStrip";

function interleaveResources(
  libs: LibraryRecord[],
  skills: DesignSkillRecord[],
  maxTotal = 6
): MixedResourceItem[] {
  const out: MixedResourceItem[] = [];
  const libSlice = libs.slice(0, 4);
  const skillSlice = skills.slice(0, 2);
  let li = 0;
  let si = 0;

  while (out.length < maxTotal && (li < libSlice.length || si < skillSlice.length)) {
    if (li < libSlice.length) {
      const lib = libSlice[li++];
      out.push({ id: `lib-${lib.id}`, kind: "library", library: lib });
    }
    if (out.length < maxTotal && si < skillSlice.length) {
      const skill = skillSlice[si++];
      out.push({ id: `skill-${skill.id}`, kind: "skill", skill });
    }
  }
  return out;
}

async function getCachedHomepageData() {
  "use cache";
  cacheTag("libraries");
  cacheLife("minutes");
  if (!process.env.MONGODB_URI) {
    return { underrated: [], popular: [], recent: [], categories: [], totalCount: 0 };
  }
  try {
    return await getHomepageDiscoveryData();
  } catch {
    return { underrated: [], popular: [], recent: [], categories: [], totalCount: 0 };
  }
}

async function getCachedHomepageSkills() {
  "use cache";
  cacheTag("skills");
  cacheLife("minutes");
  const res = await queryPublishedSkills({ limit: 8 });
  return { items: res.items, total: res.total };
}

async function HomepageContent() {
  const [{ underrated, popular, recent, categories, totalCount }, skillsData] =
    await Promise.all([getCachedHomepageData(), getCachedHomepageSkills()]);

  const skills = skillsData.items;
  const skillTotal = skillsData.total;

  const underratedMixed = interleaveResources(underrated, skills.slice(0, 2), 6);
  const popularMixed = interleaveResources(popular, skills.slice(2, 4), 6);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-atlas-grid relative flex min-h-[95svh] flex-col overflow-hidden pb-0 md:block md:min-h-0 md:pb-0">
        {/* Edge-anchored blue ambient glows matching globe rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-0 h-full w-[320px] bg-[radial-gradient(ellipse_at_0%_22%,rgba(59,130,246,0.3)_0%,rgba(147,197,253,0.2)_40%,transparent_75%)] blur-xl sm:w-[440px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-0 h-full w-[320px] bg-[radial-gradient(ellipse_at_100%_54%,rgba(59,130,246,0.3)_0%,rgba(147,197,253,0.2)_40%,transparent_75%)] blur-xl sm:w-[440px]"
        />
        <HeroSideHalftone />
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 md:block md:px-6">
          <div className="my-auto pt-32 pb-4 sm:pt-36 md:my-0 md:pt-40 md:pb-2">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-pixel block text-[42px] leading-[1.06] tracking-tight text-slate-950 sm:text-6xl md:text-[66px]">
                UI libraries &amp; skills,
                <span
                  aria-hidden="true"
                  className="ml-2 inline-flex align-top"
                >
                  <span className="inline-block h-2 w-2 rounded-[2px] bg-blue-600" />
                  <span className="mt-2 -ml-0.5 inline-block h-1.5 w-1.5 rounded-[2px] bg-slate-900" />
                </span>
                <br />
                <span className="text-blue-600">built for humans &amp; AI</span>
              </h1>

              <HeroSubheading />
            </div>

            <div className="mt-7">
              <HeroSearchBar />
            </div>
          </div>

          {/* Slot container overlapping the top of the Digital Planet */}
          <div className="relative">
            <HeroSponsorSlot />
            <DigitalPlanet totalCount={totalCount} skillCount={skillTotal} />
          </div>
        </div>
      </section>

      {/* Browsable Categories */}
      <section className="py-12">
        <div className="mx-auto mb-6 flex max-w-6xl flex-col items-center justify-center gap-2 px-4 text-center sm:px-6">
          <span className="font-mono text-xs font-medium tracking-wider text-blue-600 uppercase">
            Browse by Discipline
          </span>
          <h2 className="font-pixel text-2xl text-slate-950 sm:text-3xl">
            Explore Categories
          </h2>
        </div>

        <div className="relative w-full overflow-hidden py-4">
          <div className="animate-marquee flex w-max gap-16">
            {[...categories, ...categories].map((cat, idx) => {
              const isBlue = idx % 2 === 1;
              const zigzag =
                idx % 2 === 0 ? "-translate-y-1.5" : "translate-y-1.5";
              return (
                <Link
                  key={`${cat.slug}-${idx}`}
                  href={`/explore?category=${cat.slug}`}
                  className={`group relative flex w-[178px] shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2 transition-all duration-300 ease-out hover:z-10 hover:scale-[1.04] ${zigzag} ${
                    isBlue
                      ? "border-[#0B1220] bg-blue-600 text-white shadow-[3px_3px_0_0_rgba(11,18,32,0.85)] hover:bg-blue-700"
                      : "border-blue-500/90 bg-[#0B1220] text-white shadow-[3px_3px_0_0_rgba(37,99,235,0.85)] hover:border-blue-400"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-1 -right-1 h-1.5 w-1.5 rounded-[1px] ${
                      isBlue ? "bg-slate-950" : "bg-blue-500"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`font-mono text-base leading-none transition-transform duration-300 group-hover:scale-110 ${
                      isBlue ? "text-white" : "text-blue-400"
                    }`}
                  >
                    {cat.symbol}
                  </span>
                  <h3 className="font-pixel truncate text-xs tracking-wide text-white">
                    {cat.label}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Underrated Resources (Mixed Libraries + Design Skills) */}
      {underratedMixed.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                <Gem className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-pixel text-xl text-slate-950 sm:text-3xl">
                  Underrated Resources
                </h2>
                <p className="text-xs text-slate-500">
                  Hidden gems across UI libraries and Design Skills worth exploring
                </p>
              </div>
            </div>
            <Link
              href="/explore"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-blue-600 hover:text-blue-700 sm:text-sm"
            >
              <span>Explore all</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>

          <MobileMixedResourceSwiper
            items={underratedMixed}
            label="Underrated Resources"
          />
        </section>
      )}

      {/* Popular Resources (Mixed Libraries + Design Skills) */}
      {popularMixed.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                <Flame className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-pixel text-xl text-slate-950 sm:text-3xl">
                  Popular Resources
                </h2>
                <p className="text-xs text-slate-500">
                  Top UI libraries &amp; Design Skills ranked for modern workflows
                </p>
              </div>
            </div>
            <Link
              href="/explore?sort=popular"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-blue-600 hover:text-blue-700 sm:text-sm"
            >
              <span>Most popular</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>

          <MobileMixedResourceSwiper
            items={popularMixed}
            label="Popular Resources"
          />
        </section>
      )}

      {/* 50/50 Split: Explore Libraries | Explore Skills */}
      <ExploreDualSplitSection
        libraryCount={totalCount}
        skillCount={skillTotal}
      />

      {/* Creative MCP Feature Showcase */}
      <HomeMcpFeatureSection />

      {/* Sponsored Slots Showcase */}
      <HomepageSponsorSlots />

      {/* Locally Stored Recently Viewed */}
      <RecentlyViewedStrip />

      {/* Recently Added (placed right above Submit a Library) */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-pixel text-xl text-slate-950 sm:text-3xl">
                  Recently Added
                </h2>
                <p className="text-xs text-slate-500">
                  Freshly curated libraries added to the directory
                </p>
              </div>
            </div>
            <Link
              href="/explore?sort=recent"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium whitespace-nowrap text-blue-600 hover:text-blue-700 sm:text-sm"
            >
              <span>Latest additions</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </Link>
          </div>

          <MobileLibrarySwiper
            libraries={recent}
            label="Recently Added"
          />
        </section>
      )}

      {/* Dark-Theme Creative Bottom Callout */}
      <section className="mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-6">
        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1220] bg-[linear-gradient(to_right,rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:22px_22px] p-7 shadow-[0_20px_50px_-20px_rgba(11,18,32,0.55)] sm:flex-row sm:items-center sm:p-10">
          {/* Subtle cobalt ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.38)_0%,transparent_70%)] blur-2xl"
          />

          {/* Creative pixel accents */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-8 h-2.5 w-2.5 rounded-[2px] bg-blue-500"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-14 h-2 w-2 rounded-[1px] bg-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-8 h-2 w-2 rounded-[1px] bg-blue-400/50"
          />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-blue-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-[1px] bg-blue-400" />
              Open Curation
            </span>
            <h2 className="font-pixel mt-2 text-2xl text-white sm:text-3xl">
              Know a UI library worth indexing?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Creators and developers can suggest component kits, design
              systems, or icon packs for manual review and inclusion.
            </p>
          </div>
          <Link
            href="/submit"
            className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-4px_rgba(37,99,235,0.55)] transition-all hover:-translate-y-0.5 hover:bg-blue-500"
          >
            <span>Submit a Library</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

function HomepageSkeleton() {
  return (
    <div className="bg-atlas-grid min-h-[95svh] px-4 pt-32 pb-16 sm:px-6 md:min-h-0 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto h-10 w-72 animate-pulse rounded-xl bg-slate-200/70" />
        <div className="mx-auto mt-6 h-24 max-w-2xl animate-pulse rounded-2xl bg-slate-200/60" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomepageSkeleton />}>
      <HomepageContent />
    </Suspense>
  );
}
