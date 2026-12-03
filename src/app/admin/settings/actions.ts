"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { requirePerm } from "@/lib/admin/session";
import { audit } from "@/lib/audit";
import { saveSiteSettings } from "@/lib/settings/site";

const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string).trim() : "");
const back = (key: "saved" | "error", msg: string): never => redirect(`/admin/settings?${key}=${encodeURIComponent(msg)}`);
const EMAIL = /^[^\s<>@,]+@[^\s<>@,]+\.[^\s<>@,]{2,}$/;

export async function saveBusinessAction(fd: FormData) {
  const admin = await requirePerm("staff");
  const name = str(fd, "name") || "HJN Motors";
  const email = str(fd, "email");
  const partnershipsEmail = str(fd, "partnershipsEmail");
  if (email && !EMAIL.test(email)) back("error", "Enter a valid business email address.");
  if (partnershipsEmail && !EMAIL.test(partnershipsEmail)) back("error", "Enter a valid partnerships email address.");
  const business = {
    name,
    legalName: str(fd, "legalName") || `${name} Ltd`,
    tagline: str(fd, "tagline"),
    phoneDisplay: str(fd, "phoneDisplay"),
    phoneHref: str(fd, "phoneHref") || `tel:${str(fd, "phoneDisplay").replace(/[^\d+]/g, "")}`,
    whatsappNumber: str(fd, "whatsappNumber").replace(/\D/g, ""),
    email,
    partnershipsEmail,
    addressLines: str(fd, "addressLines").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 5),
    mapsUrl: str(fd, "mapsUrl"),
    facebookUrl: str(fd, "facebookUrl"),
    instagramUrl: str(fd, "instagramUrl"),
    openingHours: str(fd, "openingHours"),
  };
  await saveSiteSettings({ business });
  updateTag("site-settings");
  await audit(admin, "Updated business settings", business.name);
  back("saved", "Business details saved.");
}

export async function saveBrandingAction(fd: FormData) {
  const admin = await requirePerm("staff");
  const logoUrl = str(fd, "logoUrl") || null;
  await saveSiteSettings({ logoUrl });
  updateTag("site-settings");
  await audit(admin, "Updated branding", logoUrl ? "Logo set" : "Logo cleared");
  back("saved", "Branding saved.");
}

export async function saveHomepageAction(fd: FormData) {
  const admin = await requirePerm("staff");
  const headline = str(fd, "headline");
  if (!headline) back("error", "Enter a headline.");
  await saveSiteSettings({ homepage: { headline, subhead: str(fd, "subhead") } });
  updateTag("site-settings");
  await audit(admin, "Updated homepage copy");
  back("saved", "Homepage saved.");
}

export async function savePagesAction(fd: FormData) {
  const admin = await requirePerm("staff");
  await saveSiteSettings({ about: { intro: str(fd, "aboutIntro") }, contact: { intro: str(fd, "contactIntro") } });
  updateTag("site-settings");
  await audit(admin, "Updated page copy");
  back("saved", "Pages saved.");
}

/** Textarea, one FAQ per line formatted "Question | Answer". */
export async function saveFaqsAction(fd: FormData) {
  const admin = await requirePerm("staff");
  const faqs = str(fd, "faqs")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [q, ...rest] = l.split("|");
      return { q: (q ?? "").trim(), a: rest.join("|").trim() };
    })
    .filter((f) => f.q && f.a)
    .slice(0, 30);
  await saveSiteSettings({ faqs });
  updateTag("site-settings");
  await audit(admin, "Updated FAQs", `${faqs.length} entries`);
  back("saved", `Saved ${faqs.length} FAQ${faqs.length === 1 ? "" : "s"}.`);
}

/** Hidden JSON field written by TeamEditor: an array of { name, title, bio, photoUrl }. */
export async function saveTeamAction(fd: FormData) {
  const admin = await requirePerm("staff");
  const raw = str(fd, "team");
  let list: unknown[] = [];
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) list = parsed;
  } catch {
    // Malformed submission: treat as no members rather than failing the whole save.
  }
  const field = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const team = list
    .map((m) => {
      const r = m as Record<string, unknown> | null;
      return { name: field(r?.name, 80), title: field(r?.title, 80), bio: field(r?.bio, 500), photoUrl: typeof r?.photoUrl === "string" && r.photoUrl ? r.photoUrl : null };
    })
    .filter((m) => m.name)
    .slice(0, 24);
  await saveSiteSettings({ team });
  updateTag("site-settings");
  await audit(admin, "Updated team section", `${team.length} member${team.length === 1 ? "" : "s"}`);
  back("saved", `Saved ${team.length} team member${team.length === 1 ? "" : "s"}.`);
}

export async function saveSeoAction(fd: FormData) {
  const admin = await requirePerm("staff");
  await saveSiteSettings({ announcement: str(fd, "announcement").slice(0, 160), seoDescription: str(fd, "seoDescription").slice(0, 300) });
  updateTag("site-settings");
  await audit(admin, "Updated SEO and announcement settings");
  back("saved", "Saved.");
}
