import stock from "@/data/stock.json";
import type { BodyType, FuelType, Transmission, Vehicle } from "./types";

/**
 * A small starter catalogue so the site is never empty. Used as the starting point for live stock
 * (imported once from the admin) and as a read-only fallback until then. Replace it with real vehicles
 * from Admin → Stock — nothing here is real inventory.
 */
const CATALOGUE_BASE_DATE = "2026-12-01";

type Raw = (typeof stock)[number];

const bodyMap: Record<string, BodyType> = { suv: "SUV", sedan: "Saloon", hatchback: "Hatchback", wagon: "Wagon", "pickup truck": "Pickup" };
const transmissionMap: Record<string, Transmission> = { automatic: "Automatic", "semi-automatic": "Semi-automatic", manual: "Manual" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Labelled representative photos (real CC0/public-domain photos of the same make, model and generation —
 * see `public/images/stock/SOURCES.md`) for listings with no admin-uploaded photo yet. Each path replaces
 * `images[0]` only; `isRepresentativePhoto()` (src/components/ui/PlaceholderPhoto.tsx) drives the "stock
 * photo" disclaimer wherever the image is shown, and stops once the admin uploads a real photo of the
 * actual vehicle. A vehicle with no suitable CC0 match keeps its generated placeholder — not every id here.
 */
const representativePhotos: Record<string, string> = {
  "toyota-harrier-2019-premium": "/images/stock/toyota-harrier-2019-premium.jpg",
  "nissan-xtrail-2018-4wd": "/images/stock/nissan-xtrail-2018-4wd.jpg",
  "mitsubishi-pajero-2017-exceed": "/images/stock/mitsubishi-pajero-2017-exceed.jpg",
  "toyota-fielder-2016-wagon": "/images/stock/toyota-fielder-2016-wagon.jpg",
  "subaru-forester-2018-awd": "/images/stock/subaru-forester-2018-awd.jpg",
  "toyota-vitz-2016-citycar": "/images/stock/toyota-vitz-2016-citycar.jpg",
  "nissan-sylphy-2017-saloon": "/images/stock/nissan-sylphy-2017-saloon.jpg",
  "subaru-outback-2017-wagon": "/images/stock/subaru-outback-2017-wagon.jpg",
};

function normalise(r: Raw): Vehicle {
  const base = new Date(`${CATALOGUE_BASE_DATE}T09:00:00Z`).getTime();
  const months = r.addedMonthsAgo ?? 3;
  // Older listings are further back; within a group, `order` breaks ties.
  const listedAt = new Date(base - months * 30 * 86_400_000 - r.order * 60_000).toISOString();
  return {
    slug: r.id,
    make: r.make,
    model: r.model,
    year: r.year,
    price: r.price,
    previousPrice: r.previousPrice,
    mileage: r.mileage,
    transmission: transmissionMap[r.transmission ?? ""] ?? "Automatic",
    fuel: cap(r.fuel ?? "petrol") as FuelType,
    body: bodyMap[r.body ?? ""] ?? "SUV",
    colour: r.colour,
    location: r.location,
    engineCc: r.engineCc,
    seats: r.seats,
    condition: r.condition,
    duty: r.duty === "paid" ? "Duty paid" : r.duty,
    interior: r.interior ? cap(r.interior) : null,
    features: r.features,
    notes: r.notes,
    importOffer: r.notes.some((n) => /total landing cost/i.test(n)),
    images: representativePhotos[r.id]
      ? [representativePhotos[r.id], ...Array.from({ length: Math.max(0, r.photoCount - 1) }, (_, i) => `gen:${r.id}-${i + 1}`)]
      : Array.from({ length: r.photoCount }, (_, i) => `gen:${r.id}-${i}`),
    status: "published",
    source: "house",
    listedAt,
    updatedAt: listedAt,
    rank: r.order,
  };
}

export const seedVehicles: Vehicle[] = stock.map(normalise);
