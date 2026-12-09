import {
  getAllPublishedSlugs,
  getHomepageDiscoveryData as dbGetHomepageDiscoveryData,
  getLibrariesBySlugs,
  getLibraryByIdentifier,
  getLibraryBySlug,
  getSimilarLibraries,
  queryLibraries,
} from "@/lib/db/libraries";
import {
  CATEGORIES,
  getCategoryMeta,
  type LibraryQueryParams,
  type LibraryRecord,
} from "@/lib/types/library";

export async function getHomepageDiscoveryData() {
  return dbGetHomepageDiscoveryData();
}

export async function searchPublishedLibraries(params: LibraryQueryParams) {
  return queryLibraries(params);
}

export async function getPublishedLibraryBySlug(
  slug: string
): Promise<LibraryRecord | null> {
  return getLibraryBySlug(slug);
}

export async function getPublishedLibraryByIdentifier(
  identifier: string
): Promise<LibraryRecord | null> {
  return getLibraryByIdentifier(identifier);
}

export async function getAllPublishedLibrarySlugs(): Promise<string[]> {
  return getAllPublishedSlugs();
}

export async function getSimilarPublishedLibraries(
  library: LibraryRecord,
  limit = 3
): Promise<LibraryRecord[]> {
  return getSimilarLibraries(library, limit);
}

export async function getPublishedLibrariesBySlugs(
  slugs: string[]
): Promise<LibraryRecord[]> {
  return getLibrariesBySlugs(slugs);
}

export async function resolvePublishedLibrariesByIdentifiers(
  identifiers: string[]
): Promise<{ found: LibraryRecord[]; missing: string[] }> {
  const unique = Array.from(
    new Set(identifiers.map((s) => s.trim()).filter(Boolean))
  ).slice(0, 5);

  const results = await Promise.all(
    unique.map(async (id) => ({
      identifier: id,
      record: await getLibraryByIdentifier(id),
    }))
  );

  const found: LibraryRecord[] = [];
  const missing: string[] = [];
  const seenIds = new Set<string>();

  for (const item of results) {
    if (!item.record) {
      missing.push(item.identifier);
      continue;
    }
    if (!seenIds.has(item.record.id)) {
      seenIds.add(item.record.id);
      found.push(item.record);
    }
  }

  return { found, missing };
}

export interface LibraryUsageGuidance {
  library: {
    name: string;
    slug: string;
    websiteUrl: string;
    documentationUrl: string | null;
    githubUrl: string | null;
    frameworks: string[];
    styling: string[];
    placementTier: LibraryRecord["placementTier"];
  };
  topic: string | null;
  verifiedInstallation: {
    available: boolean;
    command: string | null;
    note: string;
  };
  officialResources: {
    websiteUrl: string;
    documentationUrl: string | null;
    githubUrl: string | null;
  };
  verifiedHighlights: string[];
  generalGuidance: string[];
  limitations: string[];
}

export async function getLibraryUsageGuidance(
  identifier: string,
  topic?: string
): Promise<LibraryUsageGuidance | null> {
  const lib = await getLibraryByIdentifier(identifier);
  if (!lib) return null;

  const cleanTopic = topic?.trim() || null;
  const hasDocs = Boolean(lib.documentationUrl || lib.docsUrl);
  const docsUrl = lib.documentationUrl || lib.docsUrl || null;

  const verifiedInstallation = lib.installCommand
    ? {
        available: true,
        command: lib.installCommand,
        note: "Curated installation command verified in the UIDEX directory.",
      }
    : {
        available: false,
        command: null,
        note: docsUrl
          ? `No curated CLI command stored in UIDEX. Follow the official installation guide at ${docsUrl} (never fabricate package names or flags).`
          : `No curated CLI command or documentation URL is stored in UIDEX. Check ${lib.websiteUrl} directly for official installation instructions.`,
      };

  const limitations: string[] = [];
  if (!lib.installCommand) {
    limitations.push(
      "Verified CLI install snippet is not stored locally in UIDEX; refer to official documentation before running package installation."
    );
  }
  if (!docsUrl) {
    limitations.push(
      "Dedicated documentation URL is missing from this entry; official website URL is provided instead."
    );
  }
  if (cleanTopic) {
    limitations.push(
      `Component/topic-specific API signatures for "${cleanTopic}" should be verified directly against ${docsUrl ?? lib.websiteUrl} rather than assumed.`
    );
  }

  const categoryLabels = lib.categories
    .map((slug) => getCategoryMeta(slug)?.label ?? slug)
    .join(", ");

  const generalGuidance = [
    `Primary focus: ${categoryLabels || "Frontend UI"} (${lib.pricing}).`,
    lib.frameworks.length > 0
      ? `Declared framework support: ${lib.frameworks.join(", ")}.`
      : "Framework compatibility is not explicitly constrained in metadata.",
    lib.styling.length > 0
      ? `Styling integration: ${lib.styling.join(", ")}.`
      : "Styling system details are not listed.",
    cleanTopic
      ? `For "${cleanTopic}", inspect ${docsUrl ?? lib.websiteUrl} for exact component props, accessibility attributes, and framework setup.`
      : `Review ${docsUrl ?? lib.websiteUrl} for setup steps, theming tokens, and component examples.`,
  ];

  return {
    library: {
      name: lib.name,
      slug: lib.slug,
      websiteUrl: lib.websiteUrl,
      documentationUrl: docsUrl,
      githubUrl: lib.githubUrl,
      frameworks: lib.frameworks,
      styling: lib.styling,
      placementTier: lib.placementTier,
    },
    topic: cleanTopic,
    verifiedInstallation,
    officialResources: {
      websiteUrl: lib.websiteUrl,
      documentationUrl: docsUrl,
      githubUrl: lib.githubUrl,
    },
    verifiedHighlights: lib.features,
    generalGuidance,
    limitations,
  };
}

export async function getCatalogSummaryResource() {
  const { items, total } = await queryLibraries({
    sort: "popular",
    page: 1,
    limit: 48,
  });

  return {
    totalPublished: total,
    generatedNote: "Published UIDEX UI libraries catalog.",
    categories: CATEGORIES.map((c) => ({
      slug: c.slug,
      label: c.label,
      description: c.description,
    })),
    libraries: items.map((lib) => ({
      name: lib.name,
      slug: lib.slug,
      tagline: lib.tagline,
      categories: lib.categories,
      frameworks: lib.frameworks,
      styling: lib.styling,
      pricing: lib.pricing,
      tags: lib.tags,
      websiteUrl: lib.websiteUrl,
      documentationUrl: lib.documentationUrl,
      githubUrl: lib.githubUrl,
      sponsored: lib.placementTier === "sponsored",
    })),
  };
}

