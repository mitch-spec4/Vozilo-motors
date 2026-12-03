/**
 * Business information for HJN Motors.
 *
 * These are starter defaults for a new dealership site, not a real company's real details. Replace every
 * value below from **Admin → Settings → Business** once the site is live — nothing here should stay as
 * shipped. `getSiteSettings()` (see `./settings/site`) overlays anything saved there on top of this file.
 */

export const business = {
  name: "HJN Motors",
  legalName: "HJN Motors Ltd",
  tagline: "Premium vehicles, honestly presented",
  phoneDisplay: "+254 700 000 000",
  phoneHref: "tel:+254700000000",
  whatsappNumber: "254700000000",
  email: "info@hjnmotors.co.ke",
  partnershipsEmail: "partnerships@hjnmotors.co.ke",
  addressLines: ["HJN Motors Showroom", "Nairobi, Kenya"],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nairobi%2C+Kenya",
  facebookUrl: "",
  instagramUrl: "",
  payment: {
    paybill: "",
    accountNumber: "Your phone number",
    featured30Days: 1200,
    featured15Days: 900,
    saleListingFee: 500,
  },
} as const;

/** The last line of an address — e.g. for a short "Visit us in <X>" display. */
export const addressShort = (lines: string[]) => lines[lines.length - 1] ?? "";

export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "Vehicles", href: "/vehicles" },
  { label: "About", href: "/about" },
  { label: "Finance", href: "/car-loan-calculator" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const serviceNav: NavItem[] = [
  { label: "Import on Behalf", href: "/import-on-behalf", description: "Have a car imported for you" },
  { label: "Sale on Behalf", href: "/sale-on-behalf", description: "Have your car sold for you" },
];

export const dealerNav: NavItem[] = [
  {
    label: "Partners",
    href: "/partners",
    description: "Partner benefits and dealer registration",
  },
];

export function whatsappUrl(message: string, whatsappNumber: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
