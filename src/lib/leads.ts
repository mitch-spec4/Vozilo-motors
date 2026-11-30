import "server-only";
import { getJson, putJson, readAllJson, remove } from "@/lib/storage";
import { getRetentionDays } from "@/lib/forms/config";
import type { StoredEnquiry } from "@/lib/forms/store";
import type { FormKind } from "@/lib/forms/types";
import type { LeadStatus } from "./leadStatus";

/**
 * The CRM record kept for every enquiry: pipeline status, owner, follow-up date, quote and a timeline.
 * It shares the enquiry's reference and is deleted when the retention period after its last update has passed.
 */
export { leadStatuses, statusLabel, type LeadStatus } from "./leadStatus";

export type TimelineEvent = {
  at: string;
  by: string;
  kind: "status" | "note" | "message" | "quote" | "assign" | "customer";
  text: string;
  /** Shown to the customer on the tracking page. Internal notes are never visible. */
  visible: boolean;
};

export type Quote = { amount: number; terms: string; at: string; response?: "accepted" | "declined"; respondedAt?: string };

export type Lead = {
  id: string;
  kind: FormKind;
  label: string;
  name: string;
  email: string;
  phone: string;
  summary: string;
  receivedAt: string;
  status: LeadStatus;
  assignee?: string;
  assigneeName?: string;
  followUp?: string;
  quote?: Quote;
  photos?: string[];
  timeline: TimelineEvent[];
  updatedAt: string;
};

/** What the customer may see on the tracking page. */
export type PublicLead = Pick<Lead, "id" | "label" | "summary" | "status" | "receivedAt" | "quote"> & { updates: TimelineEvent[] };

export const toPublic = (l: Lead): PublicLead => ({
  id: l.id,
  label: l.label,
  summary: l.summary,
  status: l.status,
  receivedAt: l.receivedAt,
  quote: l.quote,
  updates: l.timeline.filter((e) => e.visible).reverse(),
});

const ID = /^[0-9A-F]{10}$/;
const path = (id: string) => `leads/${id}.json`;
const valueOf = (e: StoredEnquiry, name: string) => e.fields.find((f) => f.name === name)?.value ?? "";

/** A short line for lists: the vehicle, or what the customer asked for. */
function summaryOf(e: StoredEnquiry) {
  if (e.vehicle) return e.vehicle.title;
  const car = [valueOf(e, "year") || valueOf(e, "yearFrom"), valueOf(e, "make"), valueOf(e, "model")].filter(Boolean).join(" ");
  return car || valueOf(e, "subject") || valueOf(e, "topic") || valueOf(e, "role") || e.label;
}

export const leadFromEnquiry = (e: StoredEnquiry, photos?: string[]): Lead => ({
  id: e.id,
  kind: e.kind,
  label: e.label,
  name: valueOf(e, "name"),
  email: valueOf(e, "email").toLowerCase(),
  phone: valueOf(e, "phone"),
  summary: summaryOf(e),
  receivedAt: e.receivedAt,
  status: "new",
  ...(photos?.length ? { photos } : {}),
  timeline: [],
  updatedAt: e.receivedAt,
});

export const getLead = async (id: string) => (ID.test(id) ? getJson<Lead>(path(id)) : null);
export const listLeads = () => readAllJson<Lead>("leads/", 2000);

export async function saveLead(lead: Lead) {
  await putJson(path(lead.id), { ...lead, updatedAt: new Date().toISOString() }, { overwrite: true, ttlDays: getRetentionDays() });
}

export async function deleteLead(id: string) {
  if (ID.test(id)) await remove(path(id));
}

export const event = (by: string, kind: TimelineEvent["kind"], text: string, visible = false): TimelineEvent => ({
  at: new Date().toISOString(),
  by,
  kind,
  text: text.slice(0, 2000),
  visible,
});
