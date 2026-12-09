import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getSiteUrl } from "@/lib/config/site";
import { getAllPublishedLibrarySlugs } from "@/lib/services/library.service";
import { getAllPublishedSkillSlugs } from "@/lib/services/skill.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheTag("libraries", "skills");
  cacheLife("hours");

  const baseUrl = getSiteUrl();

  const staticRoutes = [
    "",
    "/explore",
    "/skills",
    "/mcp",
    "/about",
    "/submit",
    "/owners",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  let librarySlugs: string[] = [];
  if (process.env.MONGODB_URI || process.env.MONGODB_URI_LOCAL) {
    try {
      librarySlugs = await getAllPublishedLibrarySlugs();
    } catch {
      librarySlugs = [];
    }
  }
  const skillSlugs = await getAllPublishedSkillSlugs();

  const libraryRoutes = librarySlugs.map((slug) => ({
    url: `${baseUrl}/libraries/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const skillRoutes = skillSlugs.map((slug) => ({
    url: `${baseUrl}/skills/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...libraryRoutes, ...skillRoutes];
}
