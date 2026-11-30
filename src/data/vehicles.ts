/**
 * LISTING SNAPSHOT
 *
 * `stock.json` is a snapshot of the 28 vehicle listings published on vozilo.co.ke, captured on
 * 30 November 2026, together with each listing's own photographs (public/images/stock/<id>/).
 * Prices, availability and details may have changed since the snapshot and must be confirmed
 * with Vozilo Motors. The concept site never presents these vehicles as currently available.
 */
import stock from "./stock.json";

export const SNAPSHOT_DATE = "2026-11-30";

export type Transmission = "Automatic" | "Semi-automatic" | "Manual";
export type FuelType = "Petrol" | "Diesel" | "Hybrid";
export type BodyType = "SUV" | "Saloon" | "Hatchback" | "Wagon" | "Pickup";

export type Vehicle = {
  slug: string;
  sourceUrl: string;
  make: string;
  model: string;
  year: number;
  /** Current listed price in KES, or null when the listing shows no price. */
  price: number | null;
  /** Earlier listed price when the listing shows a reduction. */
  previousPrice: number | null;
  mileage: number | null;
  transmission: Transmission;
  fuel: FuelType;
  body: BodyType;
  colour: string;
  engineCc: number | null;
  seats: number | null;
  condition: string;
  duty: string | null;
  interior: string | null;
  features: string[];
  notes: string[];
  /** Listing is an import-on-behalf offer quoting a total landing cost. */
  importOffer: boolean;
  /** Position on the live site's listing page (0 = most recent). */
  rank: number;
  images: string[];
};

type Raw = (typeof stock)[number];

const bodyMap: Record<string, BodyType> = {
  suv: "SUV",
  sedan: "Saloon",
  hatchback: "Hatchback",
  wagon: "Wagon",
  "pickup truck": "Pickup",
};

const transmissionMap: Record<string, Transmission> = {
  automatic: "Automatic",
  "semi-automatic": "Semi-automatic",
  manual: "Manual",
};

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function normalise(r: Raw): Vehicle {
  return {
    slug: r.id,
    sourceUrl: r.sourceUrl,
    make: r.make,
    model: r.model,
    year: r.year,
    price: r.price,
    previousPrice: r.previousPrice,
    mileage: r.mileage,
    transmission: transmissionMap[r.transmission ?? ""] ?? "Automatic",
    fuel: capitalise(r.fuel ?? "petrol") as FuelType,
    body: bodyMap[r.body ?? ""] ?? "SUV",
    colour: r.colour,
    engineCc: r.engineCc,
    seats: r.seats,
    condition: r.condition,
    duty: r.duty === "paid" ? "Duty paid" : r.duty,
    interior: r.interior ? capitalise(r.interior) : null,
    features: r.features,
    notes: r.notes,
    importOffer: r.notes.some((n) => /total landing cost/i.test(n)),
    rank: r.order,
    images: Array.from({ length: r.photoCount }, (_, i) => `/images/stock/${r.id}/${i}.jpg`),
  };
}

export const vehicles: Vehicle[] = stock.map(normalise).sort((a, b) => a.rank - b.rank);

export function vehicleTitle(v: Pick<Vehicle, "year" | "make" | "model">) {
  return `${v.year} ${v.make} ${v.model}`;
}

export function getVehicle(slug: string) {
  return vehicles.find((v) => v.slug === slug);
}

/** Flagship vehicles: the highest-priced listings in the snapshot. */
export function featuredVehicles(count = 6) {
  return [...vehicles].filter((v) => v.price).sort((a, b) => (b.price ?? 0) - (a.price ?? 0)).slice(0, count);
}

export function recentVehicles(count = 4) {
  return vehicles.slice(0, count);
}

export function similarVehicles(vehicle: Vehicle, count = 3) {
  const ref = vehicle.price ?? 2_000_000;
  return vehicles
    .filter((v) => v.slug !== vehicle.slug)
    .map((v) => ({
      v,
      score:
        (v.body === vehicle.body ? 0 : 1) +
        (v.make === vehicle.make ? -0.3 : 0) +
        (v.model === vehicle.model ? -0.3 : 0) +
        Math.abs((v.price ?? ref) - ref) / ref,
    }))
    .sort((a, b) => a.score - b.score)
    .slice(0, count)
    .map(({ v }) => v);
}

export const makes = [...new Set(vehicles.map((v) => v.make))].sort();
export const years = [...new Set(vehicles.map((v) => v.year))].sort((a, b) => b - a);

export function modelsFor(make: string) {
  return [...new Set(vehicles.filter((v) => !make || v.make === make).map((v) => v.model))].sort();
}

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

export const transmissions: Transmission[] = ["Automatic", "Semi-automatic", "Manual"];
export const fuelTypes: FuelType[] = ["Petrol", "Diesel", "Hybrid"];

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
