import type { SubmissionInput } from "@/lib/validation/schemas";

function formatSubmissionEmail(data: SubmissionInput): {
  subject: string;
  text: string;
} {
  const typeLabel =
    data.requestType === "add_library"
      ? "New Library Add Request"
      : data.requestType === "update_library"
        ? "Library Owner Update Request"
        : "Library Owner Removal Request";

  const subject = `[uidex] ${typeLabel}: ${data.libraryName}`;
  const text = [
    `uidex — ${typeLabel}`,
    "",
    `Library: ${data.libraryName}`,
    `Website: ${data.websiteUrl}`,
    data.categories?.length
      ? `Categories: ${data.categories.join(", ")}`
      : null,
    data.pricing ? `Pricing: ${data.pricing}` : null,
    data.shortSummary ? `Summary: ${data.shortSummary}` : null,
    "",
    `Submitted By: ${data.submitterName || "Anonymous"} (${data.relationship})`,
    `Contact Email: ${data.submitterEmail}`,
    data.notes ? `Notes: ${data.notes}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return { subject, text };
}

export async function sendSubmissionEmailNotification(
  data: SubmissionInput
): Promise<void> {
  const to = process.env.NOTIFY_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!to || !apiKey) return;

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || "uidex <onboarding@resend.dev>";
  const { subject, text } = formatSubmissionEmail(data);

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.submitterEmail,
        subject,
        text,
      }),
    });
  } catch (err) {
    console.error("Email notification error:", err);
  }
}
