import { NextResponse } from "next/server";
import { createSubmission } from "@/lib/db/libraries";
import { sendSubmissionEmailNotification } from "@/lib/notifications/email";
import { submissionSchema } from "@/lib/validation/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = submissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const created = await createSubmission(parsed.data);
    await sendSubmissionEmailNotification(parsed.data);
    return NextResponse.json({ submission: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/submissions error:", err);
    return NextResponse.json(
      { error: "Unable to submit request at this time" },
      { status: 500 }
    );
  }
}
