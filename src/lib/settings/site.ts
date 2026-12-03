import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { getJson, putJson } from "@/lib/storage";
import { business as defaultBusiness } from "@/lib/site";

/**
 * Everything the owner can edit from Admin → Settings without a code change: business details, homepage
 * and page copy, FAQs, an optional announcement banner, SEO description and logo. Saved to `settings/site.json`;
 * `src/lib/site.ts` stays as the shipped defaults (used here, and as the fallback if storage is unavailable).
 */
export type BusinessSettings = {
  name: string;
  legalName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  partnershipsEmail: string;
  addressLines: string[];
  mapsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  openingHours: string;
};

export type TeamMember = { name: string; title: string; bio: string; photoUrl: string | null };

export type SiteSettings = {
  business: BusinessSettings;
  seoDescription: string;
  /** Shown as a thin banner under the header when not empty. */
  announcement: string;
  logoUrl: string | null;
  homepage: { headline: string; subhead: string };
  about: { intro: string };
  contact: { intro: string };
  faqs: { q: string; a: string }[];
  /** Shown on the About page in a "Meet the team" section; hidden entirely when empty. */
  team: TeamMember[];
};

export const defaultSettings: SiteSettings = {
  business: { ...defaultBusiness, addressLines: [...defaultBusiness.addressLines], openingHours: "" },
  seoDescription: `${defaultBusiness.name}: premium vehicles for sale in Nairobi, importation on behalf, sale on behalf and bank asset finance guidance.`,
  announcement: "",
  logoUrl: null,
  homepage: {
    headline: "The right car, sourced with care.",
    subhead: "Quality vehicles for sale in Nairobi, importation on your behalf, and a trusted way to sell your car.",
  },
  about: { intro: `${defaultBusiness.legalName} imports and sells vehicles, and imports and sells on behalf of clients, among other services.` },
  contact: { intro: "Visit us, call, WhatsApp or send a message — we usually reply within a day." },
  faqs: [],
  team: [],
};

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("site-settings");
  cacheLife("hours");
  const saved = await getJson<Partial<SiteSettings>>("settings/site.json").catch(() => null);
  if (!saved) return defaultSettings;
  return {
    business: { ...defaultSettings.business, ...saved.business },
    seoDescription: saved.seoDescription || defaultSettings.seoDescription,
    announcement: saved.announcement ?? defaultSettings.announcement,
    logoUrl: saved.logoUrl ?? defaultSettings.logoUrl,
    homepage: { ...defaultSettings.homepage, ...saved.homepage },
    about: { ...defaultSettings.about, ...saved.about },
    contact: { ...defaultSettings.contact, ...saved.contact },
    faqs: Array.isArray(saved.faqs) ? saved.faqs : defaultSettings.faqs,
    team: Array.isArray(saved.team) ? saved.team : defaultSettings.team,
  };
}

/** Saves whole sections at a time (e.g. the full `business` object), so a shallow merge is enough. */
export async function saveSiteSettings(patch: Partial<SiteSettings>) {
  const current = (await getJson<Partial<SiteSettings>>("settings/site.json").catch(() => null)) ?? {};
  await putJson("settings/site.json", { ...current, ...patch }, { overwrite: true });
}
