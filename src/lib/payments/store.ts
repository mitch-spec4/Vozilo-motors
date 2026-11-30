import "server-only";
import { randomBytes } from "node:crypto";
import { revalidateTag } from "next/cache";
import { getUserById, saveUser } from "@/lib/accounts/store";
import { audit } from "@/lib/audit";
import { notify } from "@/lib/notify";
import { business } from "@/lib/site";
import { AlreadyExistsError, getJson, listPaths, putJson, readAllJson } from "@/lib/storage";
import { readStock, writeStock } from "@/lib/stock/store";
import { stkQuery, type Mode } from "./mpesa";

export type ProductKind = "feature" | "subscription" | "ad";
export type Product = { id: string; name: string; kind: ProductKind; price: number; days: number; description: string; active: boolean };

export type Payment = {
  id: string;
  productId: string;
  productName: string;
  kind: ProductKind;
  amount: number;
  days: number;
  ownerId: string;
  email: string;
  phone: string;
  listingSlug?: string;
  listingTitle?: string;
  mode: Mode;
  status: "pending" | "paid" | "failed";
  checkoutRequestId?: string;
  mpesaReceipt?: string;
  failureReason?: string;
  createdAt: string;
  paidAt?: string;
  lastCheckedAt?: string;
  refundRequest?: { at: string; reason: string };
  refunds: { at: string; by: string; amount: number; reference: string; reason: string }[];
};

export const PAYMENT_ID = /^[0-9A-F]{10}$/;
const day = 86_400_000;

/** The two featured-listing prices published by Vozilo Motors. Anything else is created by the site owner. */
const builtIn: Product[] = [
  { id: "feature-15", name: "Featured listing — 15 days", kind: "feature", price: business.payment.featured15Days, days: 15, description: "Your vehicle is shown first and marked Featured.", active: true },
  { id: "feature-30", name: "Featured listing — 30 days", kind: "feature", price: business.payment.featured30Days, days: 30, description: "Your vehicle is shown first and marked Featured.", active: true },
];

const PRODUCT_ID = /^[a-z0-9-]{3,40}$/;

export async function listProducts(): Promise<Product[]> {
  const custom = await readAllJson<Product>("products/", 100);
  return [...builtIn, ...custom.sort((a, b) => a.name.localeCompare(b.name))];
}
export const getProduct = async (id: string) => (PRODUCT_ID.test(id) ? ((await listProducts()).find((p) => p.id === id) ?? null) : null);
export const saveProduct = (p: Product) => putJson(`products/${p.id}.json`, p);
export const isBuiltIn = (id: string) => builtIn.some((p) => p.id === id);

export const getPayment = async (id: string) => (PAYMENT_ID.test(id) ? getJson<Payment>(`payments/${id}.json`) : null);
export const savePayment = (p: Payment) => putJson(`payments/${p.id}.json`, p);

/** One member's payments, newest first, found through a small pointer per payment instead of reading them all. */
export async function listPaymentsFor(ownerId: string) {
  const ids = (await listPaths(`payment-owner/${ownerId}/`, 200)).map((p) => p.slice(-15, -5));
  const found = (await Promise.all(ids.map(getPayment))).filter((p): p is Payment => p !== null);
  return found.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export const listPayments = async () => (await readAllJson<Payment>("payments/", 3000)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export async function createPayment(i: Pick<Payment, "productId" | "productName" | "kind" | "amount" | "days" | "ownerId" | "email" | "phone" | "listingSlug" | "listingTitle" | "mode">) {
  const p: Payment = { ...i, id: randomBytes(5).toString("hex").toUpperCase(), status: "pending", createdAt: new Date().toISOString(), refunds: [] };
  await Promise.all([savePayment(p), putJson(`payment-owner/${p.ownerId}/${p.id}.json`, {})]);
  return p;
}

export async function linkCheckout(p: Payment, checkoutRequestId: string) {
  p.checkoutRequestId = checkoutRequestId;
  await Promise.all([savePayment(p), putJson(`payment-index/${checkoutRequestId}.json`, { id: p.id })]);
}

export async function findByCheckout(checkoutRequestId: string) {
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(checkoutRequestId)) return null;
  const ptr = await getJson<{ id: string }>(`payment-index/${checkoutRequestId}.json`);
  return ptr ? getPayment(ptr.id) : null;
}

/** What the customer paid for takes effect once, however many times the confirmation arrives. */
async function applyOnce(p: Payment) {
  try {
    await putJson(`payment-applied/${p.id}.json`, { at: new Date().toISOString() }, { overwrite: false });
  } catch (err) {
    if (err instanceof AlreadyExistsError) return;
    throw err;
  }
  const from = (until?: string) => (until && Date.parse(until) > Date.now() ? Date.parse(until) : Date.now());
  if (p.kind === "feature" && p.listingSlug) {
    const v = await readStock(p.listingSlug);
    if (v && v.ownerId === p.ownerId) {
      await writeStock({ ...v, featured: true, featuredUntil: new Date(from(v.featuredUntil) + p.days * day).toISOString(), updatedAt: new Date().toISOString() });
      revalidateTag("stock", { expire: 0 });
    }
  } else if (p.kind === "subscription") {
    const u = await getUserById(p.ownerId);
    if (u) await saveUser({ ...u, plan: { name: p.productName, until: new Date(from(u.plan?.until) + p.days * day).toISOString() } });
  }
}

/** Marks a pending payment paid (from the Safaricom confirmation, a status check, or staff in simulation) and applies it. */
export async function completePayment(id: string, by: string, receipt?: string) {
  const p = await getPayment(id);
  if (!p || p.status !== "pending") return p;
  p.status = "paid";
  p.paidAt = new Date().toISOString();
  p.mpesaReceipt = receipt ?? (p.mode === "simulated" ? `SIM${p.id}` : undefined);
  await savePayment(p);
  await applyOnce(p);
  await audit(by, "Payment confirmed", p.id, `KES ${p.amount} · ${p.productName}`);
  await notify(p.ownerId, `Payment received: ${p.productName} (KES ${p.amount.toLocaleString("en-KE")}). Receipt ${p.id}.`, `/receipt/${p.id}`);
  return p;
}

export async function failPayment(id: string, by: string, reason: string) {
  const p = await getPayment(id);
  if (!p || p.status !== "pending") return p;
  p.status = "failed";
  p.failureReason = reason.slice(0, 200);
  await savePayment(p);
  await audit(by, "Payment failed", p.id, p.failureReason);
  await notify(p.ownerId, `Your payment for ${p.productName} did not go through${reason ? `: ${reason}` : "."}`, "/account");
  return p;
}

/** For a pending sandbox/live payment, asks Safaricom for the outcome (at most every 8 seconds). */
export async function reconcile(p: Payment, by: string) {
  if (p.status !== "pending" || p.mode === "simulated" || !p.checkoutRequestId) return p;
  if (p.lastCheckedAt && Date.now() - Date.parse(p.lastCheckedAt) < 8000) return p;
  p.lastCheckedAt = new Date().toISOString();
  await savePayment(p);
  try {
    const r = await stkQuery(p.checkoutRequestId);
    if (r.done) return (r.success ? await completePayment(p.id, by) : await failPayment(p.id, by, r.message)) ?? p;
  } catch (err) {
    console.error("M-Pesa status check failed", err instanceof Error ? err.message : "unknown");
  }
  return p;
}

export const refundedTotal = (p: Payment) => p.refunds.reduce((n, r) => n + r.amount, 0);
export const paymentLabel = (p: Payment) =>
  p.status !== "paid" ? (p.status === "pending" ? "Pending" : "Failed") : refundedTotal(p) >= p.amount ? "Refunded" : refundedTotal(p) > 0 ? "Part refunded" : p.refundRequest ? "Refund requested" : "Paid";
