import "server-only";
import type { DeliveryMode } from "./types";

/**
 * Environment configuration for the forms backend (see README for the full list).
 *
 * FORMS_DELIVERY=live    emails every enquiry to FORMS_TO_EMAIL and tells visitors it was sent to Vozilo.
 *                        Only set this once Vozilo Motors has authorised the site to receive enquiries.
 * (anything else)        demo mode: enquiries stay in the site owner's private inbox and visitors are told so.
 */
export function getDeliveryMode(): DeliveryMode {
  return process.env.FORMS_DELIVERY === "live" ? "live" : "demo";
}

/** Days before stored enquiries are deleted automatically (default 90, max 730). */
export function getRetentionDays() {
  const n = Number(process.env.FORMS_RETENTION_DAYS);
  return Number.isFinite(n) && n >= 1 ? Math.min(Math.floor(n), 730) : 90;
}

export type EmailConfig = { apiKey: string; to: string[]; from: string };

/** Email is sent through Resend. Returns null unless every setting is present. */
export function getEmailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  const to = (process.env.FORMS_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (!apiKey || !from || to.length === 0) return null;
  return { apiKey, from, to };
}

/** Just the sender settings, for emails that are not addressed to the enquiry recipients (e.g. newsletter confirmations). */
export function getSenderConfig(): { apiKey: string; from: string } | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.FORMS_FROM_EMAIL;
  return apiKey && from ? { apiKey, from } : null;
}
