import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthorized } from "@/lib/auth/admin";
import { createLibrary, listAllLibrariesAdmin } from "@/lib/db/libraries";
import { libraryInputSchema } from "@/lib/validation/schemas";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await listAllLibrariesAdmin();
    return NextResponse.json({ items });
  } catch (err) {
    console.error("GET /api/ingest/libraries error:", err);
    return NextResponse.json(
      { error: "Failed to load listings" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = libraryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await createLibrary(parsed.data);
    revalidateTag("libraries", { expire: 0 });
    return NextResponse.json({ library: created }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create library";
    const status = message.toLowerCase().includes("duplicate") ||
      message.toLowerCase().includes("already in use")
      ? 409
      : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
