import { NextRequest, NextResponse, connection } from "next/server";
import {
  getPublishedSkillsBySlugs,
  queryPublishedSkills,
} from "@/lib/services/skill.service";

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
      const items = await getPublishedSkillsBySlugs(slugs);
      return NextResponse.json({ items });
    }

    const rawSort = sp.get("sort");
    const sort =
      rawSort === "category" || rawSort === "version" || rawSort === "alpha"
        ? rawSort
        : undefined;
    const page = Number.parseInt(sp.get("page") ?? "1", 10) || 1;
    const limit = Number.parseInt(sp.get("limit") ?? "30", 10) || 30;

    const result = await queryPublishedSkills({
      q: sp.get("q") ?? undefined,
      category: sp.get("category") ?? undefined,
      tags: sp.get("tags") ?? undefined,
      compatibility: sp.get("compatibility") ?? undefined,
      sort,
      page,
      limit,
    });
    return NextResponse.json(result);
  } catch (err) {
    console.error("GET /api/skills error:", err);
    return NextResponse.json(
      { error: "Failed to load design skills" },
      { status: 500 }
    );
  }
}

