import { resolvePublishedLibrariesByIdentifiers } from "@/lib/services/library.service";
import { getCategoryMeta, type LibraryRecord } from "@/lib/types/library";

export interface LibraryComparisonEntry {
  slug: string;
  name: string;
  tagline: string;
  websiteUrl: string;
  pricing: LibraryRecord["pricing"];
  license: string;
  frameworks: string[];
  styling: string[];
  categories: string[];
  features: string[];
  tags: string[];
  documentation: {
    available: boolean;
    url: string | null;
  };
  github: {
    available: boolean;
    url: string | null;
  };
  useCases: string[];
  sponsored: boolean;
}

export interface LibraryComparisonResult {
  requested: string[];
  missing: string[];
  count: number;
  libraries: LibraryComparisonEntry[];
  sharedFrameworks: string[];
  sharedStyling: string[];
  summary: string;
}

function intersectLists(lists: string[][]): string[] {
  if (lists.length < 2) return lists[0] ?? [];
  const first = lists[0] ?? [];
  return first.filter((item) =>
    lists
      .slice(1)
      .every((other) =>
        other.some((val) => val.toLowerCase() === item.toLowerCase())
      )
  );
}

export async function comparePublishedLibraries(
  identifiers: string[]
): Promise<LibraryComparisonResult> {
  const { found, missing } =
    await resolvePublishedLibrariesByIdentifiers(identifiers);

  const entries: LibraryComparisonEntry[] = found.map((lib) => {
    const categoryNames = lib.categories.map(
      (slug) => getCategoryMeta(slug)?.label ?? slug
    );
    const docsUrl = lib.documentationUrl || lib.docsUrl || null;
    const useCases =
      lib.features.length > 0
        ? lib.features
        : categoryNames.length > 0
          ? categoryNames.map((label) => `General ${label} workflows`)
          : ["Not specified"];

    return {
      slug: lib.slug,
      name: lib.name,
      tagline: lib.tagline,
      websiteUrl: lib.websiteUrl,
      pricing: lib.pricing,
      license: lib.license || "Not specified",
      frameworks: lib.frameworks,
      styling: lib.styling,
      categories: categoryNames,
      features: lib.features,
      tags: lib.tags,
      documentation: {
        available: Boolean(docsUrl),
        url: docsUrl,
      },
      github: {
        available: Boolean(lib.githubUrl),
        url: lib.githubUrl,
      },
      useCases,
      sponsored: lib.placementTier === "sponsored",
    };
  });

  const sharedFrameworks = intersectLists(entries.map((e) => e.frameworks));
  const sharedStyling = intersectLists(entries.map((e) => e.styling));

  let summary = "No matching published libraries found to compare.";
  if (entries.length === 1) {
    summary = `Showing details for ${entries[0].name}. Provide 2 or more slugs to compare side-by-side.`;
  } else if (entries.length >= 2) {
    const names = entries.map((e) => e.name).join(" vs ");
    const fwPart =
      sharedFrameworks.length > 0
        ? `Shared framework support: ${sharedFrameworks.join(", ")}.`
        : "No overlapping framework listed across all compared libraries.";
    summary = `Compared ${entries.length} published libraries (${names}). ${fwPart}`;
  }

  return {
    requested: identifiers,
    missing,
    count: entries.length,
    libraries: entries,
    sharedFrameworks,
    sharedStyling,
    summary,
  };
}

