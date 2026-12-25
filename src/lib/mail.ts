import { site } from "@/content/site";

// Shared helpers for the form endpoints (contact, release notifications).
// Mail goes through Resend's REST API. Required env: RESEND_API_KEY,
// CONTACT_FROM_EMAIL. Optional: CONTACT_TO_EMAIL (defaults to site.email).

export async function sendMail({
  subject,
  text,
  replyTo,
}: {
  subject: string;
  text: string;
  replyTo: string;
}): Promise<"ok" | "not_configured" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return "not_configured";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: process.env.CONTACT_TO_EMAIL || site.email,
        reply_to: replyTo,
        subject: `[ilyntlabs.com] ${subject}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return "ok";
    // Status only: the response and the submission can contain personal data.
    console.error("Resend: HTTP", res.status);
  } catch (e) {
    console.error("Resend:", e instanceof Error ? e.name : "request failed");
  }
  return "failed";
}

export function mailResponse(result: Awaited<ReturnType<typeof sendMail>>) {
  if (result === "ok") return Response.json({ ok: true });
  if (result === "not_configured") return Response.json({ error: "not_configured" }, { status: 503 });
  return Response.json({ error: "send_failed" }, { status: 502 });
}
