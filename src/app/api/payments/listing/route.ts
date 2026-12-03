import { NextResponse, type NextRequest } from "next/server";
import { audit } from "@/lib/audit";
import { clientIp, rateLimit } from "@/lib/forms/ratelimit";
import { getLead } from "@/lib/leads";
import { sameOrigin } from "@/lib/origin";
import { mpesaMode, normalisePhone, stkPush } from "@/lib/payments/mpesa";
import { createPayment, failPayment, getProduct, linkCheckout, listPaymentsForLead } from "@/lib/payments/store";

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

const LEAD_ID = /^[0-9A-F]{10}$/;

/** Starts the one-time sale-on-behalf listing fee for an anonymous seller, tied to their lead by its reference. */
export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return json({ error: "This request was not allowed." }, 403);
  if (!rateLimit(`pay-listing:${clientIp(req.headers)}`, 6, 10 * 60 * 1000).ok) return json({ error: "Too many payment attempts. Please wait a few minutes." }, 429);

  const body = (await req.json().catch(() => null)) as { leadId?: unknown; phone?: unknown } | null;
  const leadId = typeof body?.leadId === "string" ? body.leadId.toUpperCase() : "";
  if (!LEAD_ID.test(leadId)) return json({ error: "That request could not be found." }, 422);
  const lead = await getLead(leadId);
  if (!lead || lead.kind !== "sale") return json({ error: "That request could not be found." }, 422);

  const phone = typeof body?.phone === "string" ? normalisePhone(body.phone) : null;
  if (!phone) return json({ error: "Enter a valid Safaricom number, e.g. 0712 345 678." }, 422);

  const product = await getProduct("sale-listing-fee");
  if (!product?.active) return json({ error: "That product is not available." }, 422);

  // Pressing the button twice, or paying then coming back, must not charge twice.
  const existing = await listPaymentsForLead(leadId);
  if (existing.some((p) => p.status === "paid")) return json({ error: "This request has already been paid for." }, 422);
  const recent = existing.find((p) => p.status === "pending" && Date.now() - Date.parse(p.createdAt) < 120_000);
  if (recent) return json({ id: recent.id, mode: recent.mode, status: recent.status });

  const mode = mpesaMode();
  const payment = await createPayment({
    productId: product.id,
    productName: product.name,
    kind: product.kind,
    amount: product.price,
    days: product.days,
    ownerId: "",
    email: lead.email,
    phone,
    leadId,
    mode,
  });

  if (mode !== "simulated") {
    try {
      const sent = await stkPush({ phone, amount: product.price, reference: `HJN${payment.id}`, description: "HJN Motors" });
      await linkCheckout(payment, sent.checkoutRequestId);
    } catch (err) {
      const message = err instanceof Error ? err.message : "The payment prompt could not be sent.";
      await failPayment(payment.id, "System", message);
      return json({ error: message }, 502);
    }
  }
  await audit(`Seller ${lead.email}`, "Started payment", payment.id, `${product.name} · KES ${product.price} · ${mode}`);
  return json({ id: payment.id, mode, status: "pending" });
}
