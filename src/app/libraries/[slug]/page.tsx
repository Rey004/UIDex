import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Eye,
  Bookmark,
  ShieldAlert,
} from "lucide-react";
import {
  getAllPublishedSlugs,
  getLibraryBySlug,
  getSimilarLibraries,
} from "@/lib/db/libraries";
import { getCategoryMeta, getPricingLabel } from "@/lib/types/library"; 
import { LibraryCover } from "@/components/library/LibraryCover";
import { LibraryLogoBadge } from "@/components/library/LibraryLogoBadge";
import { LibraryCard } from "@/components/library/LibraryCard";
import { LibraryDetailActions } from "@/components/library/LibraryDetailActions";

export async function generateStaticParams() {
  if (!process.env.MONGODB_URI) {
    return [{ slug: "shadcn-ui" }];
  }
  try {
    const slugs = await getAllPublishedSlugs();
    return slugs.length > 0
      ? slugs.map((slug) => ({ slug }))
      : [{ slug: "shadcn-ui" }];
  } catch {
    return [{ slug: "shadcn-ui" }];
  }
}

async function getCachedLibrary(slug: string) {
  "use cache";
  cacheTag("libraries");
  cacheLife("minutes");
  if (!process.env.MONGODB_URI) return null;
  try {
    return await getLibraryBySlug(slug);
  } catch {
    return null;
  }
}

async function getCachedSimilar(slug: string) {
  "use cache";
  cacheTag("libraries");
  cacheLife("minutes");
  if (!process.env.MONGODB_URI) return [];
  try {
    const lib = await getLibraryBySlug(slug);
    if (!lib) return [];
    return await getSimilarLibraries(lib, 3);
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const library = await getCachedLibrary(slug);

  if (!library) {
    return {
      title: "Library Not Found",
    };
  }

  const cover = library.ogImageUrl || library.twitterImageUrl;

  return {
    title: library.name,
    description: library.tagline || library.description,
    alternates: {
      canonical: `/libraries/${library.slug}`,
    },
    openGraph: {
      title: `${library.name} — UI Library Profile`,
      description: library.tagline || library.description,
      type: "article",
      images: cover ? [{ url: cover }] : undefined,
    },
    twitter: {
      card: cover ? "summary_large_image" : "summary",
      title: `${library.name} · uidex`,
      description: library.tagline || library.description,
      images: cover ? [cover] : undefined,
    },
  };
}

async function LibraryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const library = await getCachedLibrary(slug);
  if (!library) {
    notFound();
  }

  const similar = await getCachedSimilar(slug);
  const primaryCat = getCategoryMeta(library.categories[0] ?? "");

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
        <Link
          href="/explore"
          className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-blue-600"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Explore Directory</span>
        </Link>
        {primaryCat && (
          <>
            <span>/</span>
            <Link
              href={`/explore?category=${primaryCat.slug}`}
              className="hover:text-blue-600"
            >
              {primaryCat.label}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="truncate font-medium text-slate-900">{library.name}</span>
      </nav>

      {/* Editorial Header */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            {library.categories.map((catSlug) => {
              const cat = getCategoryMeta(catSlug);
              return (
                <Link
                  key={catSlug}
                  href={`/explore?category=${catSlug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                >
                  <span className="font-mono">{cat?.symbol ?? "◈"}</span>
                  <span>{cat?.label ?? catSlug}</span>
                </Link>
              );
            })}
            <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700">
              {getPricingLabel(library.pricing)}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <LibraryLogoBadge
              name={library.name}
              logoUrl={library.logoUrl}
              size="lg"
            />
            <div>
              <h1 className="font-pixel text-3xl tracking-tight text-slate-950 sm:text-4xl">
                {library.name}
              </h1>
              <p className="mt-1 text-base font-medium text-slate-600">
                {library.tagline}
              </p>
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed text-slate-700">
            {library.description}
          </p>

          {/* Primary External Links + Bookmark */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={library.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-600"
            >
              <span>Visit Official Website</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            {library.docsUrl?.trim() && (
              <a
                href={library.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700"
              >
                <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>Documentation</span>
              </a>
            )}

            {library.githubUrl?.trim() && (
              <a
                href={library.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
              </a>
            )}
          </div>

          <div className="mt-4">
            <LibraryDetailActions slug={library.slug} name={library.name} />
          </div>
        </div>

        {/* Cover Image Column */}
        <div className="lg:col-span-5">
          <LibraryCover
            name={library.name}
            ogImageUrl={library.ogImageUrl}
            twitterImageUrl={library.twitterImageUrl}
            logoUrl={library.logoUrl}
            categorySymbol={primaryCat?.symbol ?? "◈"}
            size="detail"
          />
        </div>
      </div>

      {/* Technical Specifications & Highlights */}
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Highlights */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-7">
          <h2 className="font-pixel text-xl text-slate-950">
            Key Capabilities
          </h2>
          {library.features.length > 0 ? (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {library.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-[#FAFBFD] p-3 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              Explore the official documentation and repository links above for
              installation guides, API references, and live examples.
            </p>
          )}
        </div>

        {/* Technical Metadata */}
        <aside className="rounded-2xl border border-slate-200/90 bg-white p-6 lg:col-span-5">
          <h2 className="font-pixel text-xl text-slate-950">
            Technical Stack
          </h2>

          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="font-mono text-xs text-slate-500 uppercase">
                Supported Frameworks
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {library.frameworks.map((fw) => (
                  <Link
                    key={fw}
                    href={`/explore?framework=${encodeURIComponent(fw)}`}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  >
                    {fw}
                  </Link>
                ))}
              </dd>
            </div>

            <div>
              <dt className="font-mono text-xs text-slate-500 uppercase">
                Styling Technologies
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {library.styling.map((st) => (
                  <Link
                    key={st}
                    href={`/explore?styling=${encodeURIComponent(st)}`}
                    className="rounded-lg border border-blue-200/80 bg-blue-50/70 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100"
                  >
                    {st}
                  </Link>
                ))}
              </dd>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div>
                <dt className="font-mono text-xs text-slate-500 uppercase">
                  Pricing &amp; License
                </dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {getPricingLabel(library.pricing)}
                  {library.license ? ` · ${library.license}` : ""}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-xs text-slate-500 uppercase">
                  Community Signals
                </dt>
                <dd className="mt-1 flex items-center gap-3 font-mono text-xs text-slate-700">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5 text-slate-400" />
                    {library.views}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Bookmark className="h-3.5 w-3.5 text-blue-600" />
                    {library.bookmarksCount}
                  </span>
                </dd>
              </div>
            </div>
          </dl>
        </aside>
      </div>

      {/* Subtle Owner Support Notice */}
      <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-5 py-4 text-xs text-slate-600 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <span>
            Listed independently by uidex for discovery. No official affiliation
            is implied.
          </span>
        </div>
        <Link
          href={`/owners?library=${encodeURIComponent(library.slug)}`}
          className="shrink-0 font-medium text-blue-700 hover:underline"
        >
          Are you the owner of this library? Request an update or removal.
        </Link>
      </div>

      {/* Similar Libraries */}
      {similar.length > 0 && (
        <section className="mt-14">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <span className="font-mono text-xs font-medium text-blue-600 uppercase">
                Related Ecosystem
              </span>
              <h2 className="font-pixel mt-1 text-2xl text-slate-950">
                Similar Libraries
              </h2>
            </div>
            <Link
              href={
                primaryCat
                  ? `/explore?category=${primaryCat.slug}`
                  : "/explore"
              }
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Browse more →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((item) => (
              <LibraryCard key={item.id} library={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default function LibraryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
          <div className="mt-6 h-64 animate-pulse rounded-2xl bg-slate-200/70" />
        </div>
      }
    >
      <LibraryDetailContent params={params} />
    </Suspense>
  );
}
