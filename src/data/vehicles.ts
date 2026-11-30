/**
 * Presentation constants for vehicle pages. The vehicles themselves live in `src/lib/stock`
 * (live storage, with the 30 November 2026 snapshot of vozilo.co.ke as the starting point).
 */
import type { BodyType } from "@/lib/stock/types";

export { vehicleTitle } from "@/lib/stock/types";
export { SNAPSHOT_DATE } from "@/lib/stock/seed";

const img = (id: string, i = 0) => `/images/stock/${id}/${i}.jpg`;

export const bodyTypes: { value: BodyType; label: string; image: string; blurb: string }[] = [
  { value: "SUV", label: "SUVs & 4x4", image: img("toyota-land-cruiser-prado-97543162"), blurb: "Land Cruiser, Prado, Pajero and more" },
  { value: "Hatchback", label: "Hatchbacks", image: img("nissan-note-79156832"), blurb: "Efficient city companions" },
  { value: "Saloon", label: "Saloons", image: img("nissan-sylphy-43218657"), blurb: "Comfortable everyday saloons" },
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


/** Photography from the live listings, used for page headers and editorial sections. */
export const scenes = {
  hero: img("toyota-landcruiser-gx-v8-19653204", 1),
  heroAlt: img("toyota-landcruiser-gx-v8-19653204", 0),
  landCruiserBeige: img("toyota-landcruiser-zx-v8-63297058", 0),
  wheel: img("toyota-landcruiser-zx-v8-63297058", 2),
  headlight: img("toyota-land-cruiser-prado-17398602", 3),
  tailLight: img("toyota-land-cruiser-prado-17398602", 1),
  pradoWhite: img("toyota-land-cruiser-prado-17398602", 0),
  dashboard: img("toyota-land-cruiser-prado-87640925", 4),
  pajeroWhite: img("mitsubishi-pajero-96327158", 0),
  pajeroInterior: img("mitsubishi-pajero-96327158", 4),
  pajeroGrey: img("mitsubishi-pajero-20683519", 4),
  harrier: img("toyota-harrier-75216348", 4),
  cx5: img("mazda-cx-5-40972561", 0),
  prestige: img("toyota-land-cruiser-prado-97543162", 0),
} as const;
