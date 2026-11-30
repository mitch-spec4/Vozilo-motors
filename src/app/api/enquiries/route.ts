import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { formDefinitions } from "@/lib/forms/definitions";
import { validateFields } from "@/lib/forms/validate";
import { getDeliveryMode, getEmailConfig, getRetentionDays } from "@/lib/forms/config";
import { clientIp, rateLimit } from "@/lib/forms/ratelimit";
import { saveEnquiry, type StoredEnquiry } from "@/lib/forms/store";
import { sendEnquiryEmail } from "@/lib/forms/email";
import type { EnquiryRequest, EnquiryResponse, FormKind } from "@/lib/forms/types";
import { getVehicle, vehicleTitle } from "@/data/vehicles";
import { siteUrl } from "@/lib/site";

const MAX_BODY = 32 * 1024;
const MIN_FILL_MS = 1500;
const LIMIT = { count: 5, windowMs: 10 * 60 * 1000 };

const json = (body: EnquiryResponse, status = 200, headers?: HeadersInit) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const fail = (status: number, code: string, message: string, errors?: Record<string, string>) =>
  json({ ok: false, code, message, errors }, status);

function sameOrigin(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const host = new URL(origin).host;
      if (host !== req.headers.get("host") && host !== new URL(siteUrl).host) return false;
    } catch {
      return false;
    }
  }
  return req.headers.get("sec-fetch-site") !== "cross-site";
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403, "forbidden", "This request was not allowed.");
  if (!req.headers.get("content-type")?.includes("application/json"))
    return fail(415, "unsupported", "Please send the form as JSON.");

  const raw = await req.text();
  if (raw.length > MAX_BODY) return fail(413, "too_large", "That submission is too large.");

  let body: EnquiryRequest;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "bad_request", "That submission could not be read.");
  }
  if (!body || typeof body !== "object" || typeof body.fields !== "object" || body.fields === null)
    return fail(400, "bad_request", "That submission could not be read.");

  const kind = body.kind as FormKind;
  const definition = formDefinitions[kind];
  if (!definition) return fail(400, "bad_request", "Unknown form.");

  // Honeypot: pretend it worked so bots do not learn anything, but store and send nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return json({ ok: true, id: randomBytes(5).toString("hex").toUpperCase(), mode: getDeliveryMode(), retentionDays: getRetentionDays() });
  }
  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < MIN_FILL_MS && body.startedAt <= Date.now()) {
    return fail(400, "too_fast", "That was very quick. Please check your details and try again.");
  }

  const limit = rateLimit(`enq:${clientIp(req.headers)}`, LIMIT.count, LIMIT.windowMs);
  if (!limit.ok) {
    return json(
      { ok: false, code: "rate_limited", message: "Too many submissions. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(limit.retryAfter) },
    );
  }

  const { errors, clean, valid } = validateFields(definition.fields, body.fields);
  if (!valid) return fail(422, "invalid", "Please check the highlighted fields.", errors);

  let vehicle: StoredEnquiry["vehicle"];
  if (kind === "vehicle") {
    const v = typeof body.context?.vehicle === "string" ? getVehicle(body.context.vehicle) : undefined;
    if (!v) return fail(422, "invalid", "That vehicle could not be found.");
    vehicle = { slug: v.slug, title: vehicleTitle(v), url: `${siteUrl}/vehicles/${v.slug}` };
  }

  const mode = getDeliveryMode();
  if (mode === "live" && !getEmailConfig()) {
    // Never silently downgrade: a visitor must not be told their enquiry went to Vozilo when it did not.
    console.error("FORMS_DELIVERY=live but email settings are incomplete");
    return fail(503, "not_configured", "Enquiries are temporarily unavailable. Please contact Vozilo Motors directly.");
  }

  const record: StoredEnquiry = {
    id: randomBytes(5).toString("hex").toUpperCase(),
    kind,
    label: definition.label,
    receivedAt: new Date().toISOString(),
    mode,
    email: "not-configured",
    fields: definition.fields
      .filter((f) => clean[f.name])
      .map((f) => ({ name: f.name, label: f.label, value: clean[f.name] })),
    vehicle,
  };

  record.email = await sendEnquiryEmail(record);

  let saved = true;
  try {
    await saveEnquiry(record);
  } catch (err) {
    saved = false;
    console.error("Enquiry could not be stored", err instanceof Error ? err.message : "unknown");
  }

  const delivered = saved || record.email === "sent";
  if (!delivered) return fail(503, "storage_unavailable", "We could not save your enquiry. Please try again or contact Vozilo Motors directly.");
  if (mode === "live" && record.email !== "sent") {
    return fail(502, "delivery_failed", "We could not send your enquiry to Vozilo Motors. Please contact them directly on WhatsApp or by phone.");
  }

  return json({ ok: true, id: record.id, mode, retentionDays: getRetentionDays() });
}
