import { NextResponse } from "next/server";
import { getLead } from "@/lib/leads";
import { getPayment, reconcile } from "@/lib/payments/store";

/**
 * Status of an anonymous sale-listing-fee payment. The payment id is the only credential — the same
 * unguessable 40-bit reference the seller's own browser just received — since there is no account to check
 * ownership against. Scoped to kind "listing" and an empty ownerId so it can never read any other payment.
 */
export async function GET(_req: Request, ctx: RouteContext<"/api/payments/listing/[id]">) {
  const { id } = await ctx.params;
  let p = await getPayment(id);
  if (!p || p.kind !== "listing" || p.ownerId !== "") return NextResponse.json({ error: "Not found" }, { status: 404 });
  p = await reconcile(p, "System");
  const lead = p.status === "paid" && p.leadId ? await getLead(p.leadId) : null;
  return NextResponse.json(
    { status: p.status, receipt: p.id, failureReason: p.failureReason ?? null, reviewDate: lead?.followUp ?? null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
