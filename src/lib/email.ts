import "server-only";
import { getSenderConfig } from "@/lib/forms/config";

/** Sends one email through Resend. Never throws; returns the outcome so callers can react honestly. */
export async function sendEmail(opts: {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}): Promise<"sent" | "failed" | "not-configured"> {
  const cfg = getSenderConfig();
  if (!cfg) return "not-configured";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${cfg.apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: cfg.from,
        to: opts.to,
        subject: opts.subject,
        text: opts.text,
        ...(opts.html ? { html: opts.html } : {}),
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Email rejected", res.status);
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("Email error", err instanceof Error ? err.name : "unknown");
    return "failed";
  }
}
