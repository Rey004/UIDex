import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/auth/admin";
import { listSubmissionsAdmin } from "@/lib/db/libraries";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await listSubmissionsAdmin();
    return NextResponse.json({ items });
  } catch (err) {
    console.error("GET /api/ingest/submissions error:", err);
    return NextResponse.json(
      { error: "Failed to load submissions" },
      { status: 500 }
    );
  }
}
