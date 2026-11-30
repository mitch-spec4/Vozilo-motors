/**
 * Business information for the concept redesign.
 *
 * Everything in `business` was taken from the public website (vozilo.co.ke) at the time of the
 * redesign. Anything that could not be verified is kept in `needsConfirmation` so it can be shown
 * with a clear label instead of being presented as fact.
 */

export const business = {
  name: "Vozilo Motors",
  legalName: "Vozilo Motors Ltd",
  phoneDisplay: "+254 723 757 575",
  phoneHref: "tel:+254723757575",
  whatsappNumber: "254723757575",
  email: "csd@vozilo.co.ke",
  dealersEmail: "dealers@vozilo.co.ke",
  dealersPhoneDisplay: "0720 026 026",
  dealersPhoneHref: "tel:+254720026026",
  addressLines: [
    "Along Ralph Bunche Road, near the junction of Bishop Road",
    "A few metres from Nairobi Hospital",
    "Kilimani, Nairobi, Kenya",
  ],
  addressShort: "Ralph Bunche Road, Kilimani, Nairobi",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ralph+Bunche+Road+and+Bishop+Road%2C+Kilimani%2C+Nairobi",
  facebookUrl: "https://www.facebook.com/vozilo.co.kee/",
  liveSite: "https://vozilo.co.ke/",
  payment: {
    paybill: "7047459",
    accountNumber: "Your phone number",
    featured30Days: 1200,
    featured15Days: 900,
  },
} as const;

/** Details published inconsistently (or not at all) on the live site. */
export const needsConfirmation = {
  dealerAltPhones:
    "The live site lists a second dealer line as 0732 022 022 on one page and 0733 026 026 on another.",
} as const;

/**
 * This site is an unofficial concept, so it asks search engines to stay away. Once Vozilo Motors has approved it, set
 * ALLOW_INDEXING=true (and redeploy) to let it be indexed.
 */
export const allowIndexing = process.env.ALLOW_INDEXING === "true";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "Vehicles", href: "/vehicles" },
  { label: "About", href: "/about" },
  { label: "Import on Behalf", href: "/import-on-behalf" },
  { label: "Sale on Behalf", href: "/sale-on-behalf" },
  { label: "Finance", href: "/car-loan-calculator" },
  { label: "Journal", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const dealerNav: NavItem[] = [
  {
    label: "Partners",
    href: "/partners",
    description: "Partner benefits and dealer registration",
  },
  {
    label: "How to Pay for Postings",
    href: "/how-to-pay",
    description: "Featured listing costs and M-Pesa steps",
  },
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
