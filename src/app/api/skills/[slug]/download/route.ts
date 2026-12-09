import { NextRequest, NextResponse, connection } from "next/server";
import {
  buildSkillMarkdownFile,
  buildSkillPackageZip,
  getPublishedSkillBySlug,
} from "@/lib/services/skill.service";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  await connection();
  const { slug } = await context.params;
  const skill = await getPublishedSkillBySlug(slug);
  if (!skill) {
    return NextResponse.json({ error: "Design skill not found" }, { status: 404 });
  }

  const format = request.nextUrl.searchParams.get("format") || "md";

  if (format === "zip") {
    const zipBuffer = buildSkillPackageZip(skill);
    return new NextResponse(new Uint8Array(zipBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${skill.slug}-skill.zip"`,
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  const markdown = buildSkillMarkdownFile(skill);
  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${skill.slug}-SKILL.md"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}

