/**
 * Presentation constants for vehicle pages. The vehicles themselves live in `src/lib/stock`
 * (live storage, starting from a small sample catalogue — see `src/lib/stock/seed.ts`).
 */
import type { BodyType } from "@/lib/stock/types";

export { vehicleTitle } from "@/lib/stock/types";

const img = (id: string, i = 0) => `gen:${id}-${i}`;

/**
 * Category tiles only ever illustrate a body style in general, never a specific listing, so real photography
 * is safe to use here (unlike a numbered vehicle listing, which must not show a photo of a different real
 * car). The three real photos are public-domain/CC0 from Wikimedia Commons — see public/images/scenes/SOURCES.md.
 * Wagon and Pickup keep generated art: the only CC0 options found were a stylistic mismatch for the brand.
 */
export const bodyTypes: { value: BodyType; label: string; image: string; blurb: string }[] = [
  { value: "SUV", label: "SUVs & 4x4", image: "/images/scenes/suv-landcruiser.jpg", blurb: "Land Cruiser, Prado, Pajero and more" },
  { value: "Hatchback", label: "Hatchbacks", image: "/images/scenes/hatchback.jpg", blurb: "Efficient city companions" },
  { value: "Saloon", label: "Saloons", image: "/images/scenes/saloon-sedan.jpg", blurb: "Comfortable everyday saloons" },
  { value: "Wagon", label: "Wagons", image: img("toyota-fielder-43502716"), blurb: "Space for family and business" },
  { value: "Pickup", label: "Pickups", image: img("ford-ranger-69853402"), blurb: "Built for work" },
];

export const priceRanges = [
  { value: "0-1000000", label: "Under KES 1M" },
  { value: "1000000-2000000", label: "KES 1M – 2M" },
  { value: "2000000-5000000", label: "KES 2M – 5M" },
  { value: "5000000-10000000", label: "KES 5M – 10M" },
  { value: "10000000-", label: "KES 10M and above" },
] as const;


/**
 * Page-header and editorial backgrounds. Real photos (public domain/CC0, see public/images/scenes/SOURCES.md)
 * where the supply allowed; each is reused across a couple of pages since only a handful were found that were
 * both cleanly licensed and free of plates, faces or dealer branding. No vehicle listing uses these.
 */
export const scenes = {
  hero: "/images/scenes/suv-landcruiser.jpg",
  heroAlt: "/images/scenes/saloon-sedan.jpg",
  landCruiserBeige: "/images/scenes/suv-landcruiser.jpg",
  wheel: "/images/scenes/wheel-detail.jpg",
  headlight: "/images/scenes/headlight-detail.jpg",
  dashboard: "/images/scenes/dashboard.jpg",
  pajeroWhite: "/images/scenes/saloon-sedan.jpg",
  harrier: "/images/scenes/hatchback.jpg",
  cx5: "/images/scenes/suv-landcruiser.jpg",
  prestige: "/images/scenes/saloon-sedan.jpg",
} as const;
