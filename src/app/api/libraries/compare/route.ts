import { NextRequest, NextResponse, connection } from "next/server";
import { comparePublishedLibraries } from "@/lib/services/comparison.service";
import { compareLibrariesQuerySchema } from "@/lib/validation/schemas";

export async function GET(request: NextRequest) {
  await connection();
  try {
    const slugsRaw = request.nextUrl.searchParams.get("slugs") ?? "";
    const slugs = slugsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const parsed = compareLibrariesQuerySchema.safeParse({ slugs });
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid comparison request",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const comparison = await comparePublishedLibraries(parsed.data.slugs);
    return NextResponse.json(comparison);
  } catch (err) {
    console.error("GET /api/libraries/compare error:", err);
    return NextResponse.json(
      { error: "Failed to compare libraries" },
      { status: 500 }
    );
  }
}

