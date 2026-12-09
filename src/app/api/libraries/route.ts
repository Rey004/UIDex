import { NextRequest, NextResponse, connection } from "next/server";
import {
  getPublishedLibrariesBySlugs,
  searchPublishedLibraries,
} from "@/lib/services/library.service";

export async function GET(request: NextRequest) {
  await connection();
  try {
    const sp = request.nextUrl.searchParams;
    const slugsParam = sp.get("slugs");

    if (slugsParam !== null) {
      const slugs = slugsParam
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const items = await getPublishedLibrariesBySlugs(slugs);
      return NextResponse.json({ items });
    }

    const sortRaw = sp.get("sort");
    const sort =
      sortRaw === "popular" || sortRaw === "alpha" || sortRaw === "recent"
        ? sortRaw
        : "recent";

    const page = Number.parseInt(sp.get("page") ?? "1", 10) || 1;
    const limit = Number.parseInt(sp.get("limit") ?? "30", 10) || 30;

    const result = await searchPublishedLibraries({
      q: sp.get("q") ?? undefined,
      category: sp.get("category") ?? undefined,
      framework: sp.get("framework") ?? undefined,
      styling: sp.get("styling") ?? undefined,
      pricing: sp.get("pricing") ?? undefined,
      tags: sp.get("tags") ?? undefined,
      sort,
      page,
      limit,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/libraries error:", err);
    return NextResponse.json(
      { error: "Failed to load libraries" },
      { status: 500 }
    );
  }
}
