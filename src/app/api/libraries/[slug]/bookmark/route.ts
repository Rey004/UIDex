import { NextResponse } from "next/server";
import { adjustLibraryBookmarkCount } from "@/lib/db/libraries";
import { bookmarkTelemetrySchema } from "@/lib/validation/schemas";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const body = await request.json();
    const parsed = bookmarkTelemetrySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    await adjustLibraryBookmarkCount(slug, parsed.data.action);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/libraries/[slug]/bookmark error:", err);
    return NextResponse.json(
      { error: "Failed to update bookmark count" },
      { status: 500 }
    );
  }
}
