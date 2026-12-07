import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthorized } from "@/lib/auth/admin";
import { deleteLibraryById, updateLibraryById } from "@/lib/db/libraries";
import { libraryPatchSchema } from "@/lib/validation/schemas";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = libraryPatchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = await updateLibraryById(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Library not found" }, { status: 404 });
    }

    revalidateTag("libraries", { expire: 0 });
    return NextResponse.json({ library: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update library";
    const status = message.toLowerCase().includes("duplicate") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const deleted = await deleteLibraryById(id);
    if (!deleted) {
      return NextResponse.json({ error: "Library not found" }, { status: 404 });
    }

    revalidateTag("libraries", { expire: 0 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/ingest/libraries/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete library" },
      { status: 500 }
    );
  }
}
