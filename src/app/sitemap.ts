import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { getAllPublishedSlugs } from "@/lib/db/libraries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheTag("libraries");
  cacheLife("hours");

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticRoutes = ["", "/explore", "/about", "/submit", "/owners"].map(
    (path) => ({
      url: `${baseUrl}${path}`,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  let slugs: string[] = [];
  try {
    slugs = await getAllPublishedSlugs();
  } catch {
    slugs = [];
  }

  const libraryRoutes = slugs.map((slug) => ({
    url: `${baseUrl}/libraries/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...libraryRoutes];
}
