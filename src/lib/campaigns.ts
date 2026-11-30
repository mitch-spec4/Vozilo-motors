import "server-only";
import { randomBytes } from "node:crypto";
import { sendBatch, sendEmail } from "@/lib/email";
import { getDeliveryMode } from "@/lib/forms/config";
import { linkFor, listSubscribers } from "@/lib/newsletter";
import { siteUrl } from "@/lib/site";
import { getJson, putJson, readAllJson } from "@/lib/storage";

export type Campaign = {
  id: string;
  subject: string;
  body: string;
  createdAt: string;
  createdBy: string;
  sentAt?: string;
  recipients?: number;
  delivered?: number;
};

const ID = /^[a-f0-9]{12}$/;
export const getCampaign = async (id: string) => (ID.test(id) ? getJson<Campaign>(`campaigns/${id}.json`) : null);
export const saveCampaign = (c: Campaign) => putJson(`campaigns/${c.id}.json`, c);
export const listCampaigns = async () => (await readAllJson<Campaign>("campaigns/", 200)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const newCampaign = (subject: string, body: string, by: string): Campaign => ({ id: randomBytes(6).toString("hex"), subject, body, createdAt: new Date().toISOString(), createdBy: by });

/** One recipient's copy: the message, why they get it, and their own unsubscribe link. */
function copyFor(c: Campaign, email: string) {
  const unsubscribe = linkFor(siteUrl, "unsubscribe", email);
  const demo = getDeliveryMode() === "demo" ? "\nSent from an independent concept website, not by Vozilo Motors." : "";
  return { to: email, subject: c.subject, text: `${c.body}\n\n—\nYou are receiving this because you subscribed at ${siteUrl}.\nUnsubscribe: ${unsubscribe}${demo}`, headers: { "List-Unsubscribe": `<${unsubscribe}>` } };
}

export const sendTest = (c: Campaign, to: string) => sendEmail({ to, subject: `[Test] ${c.subject}`, text: copyFor(c, to).text });

/** Sends to every confirmed subscriber, 100 at a time. A campaign can only be sent once. */
export async function sendCampaign(c: Campaign) {
  const people = (await listSubscribers()).filter((s) => s.status === "confirmed");
  let delivered = 0;
  for (let i = 0; i < people.length; i += 100) {
    const chunk = people.slice(i, i + 100);
    if ((await sendBatch(chunk.map((s) => copyFor(c, s.email)))) === "sent") delivered += chunk.length;
  }
  const done = { ...c, sentAt: new Date().toISOString(), recipients: people.length, delivered };
  await saveCampaign(done);
  return done;
}
