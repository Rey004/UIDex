import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/auth/admin";
import { fetchAndExtractMetadata } from "@/lib/extractor/metadata";
import { findDuplicateLibraryByUrl } from "@/lib/db/libraries";
import { extractRequestSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = extractRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid URL",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const extracted = await fetchAndExtractMetadata(parsed.data.url);
    const duplicate = await findDuplicateLibraryByUrl(extracted.finalUrl);

    return NextResponse.json({
      metadata: {
        ...extracted,
        duplicate,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to extract metadata";
    return NextResponse.json({ error: message }, { status: 422 });
  }
}
