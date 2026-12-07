import { NextResponse } from "next/server";
import { incrementLibraryView } from "@/lib/db/libraries";

export async function POST(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }
    await incrementLibraryView(slug);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("POST /api/libraries/[slug]/view error:", err);
    return NextResponse.json({ error: "Failed to record view" }, { status: 500 });
  }
}
