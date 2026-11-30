import type { Metadata } from "next";
import { Suspense } from "react";
import { scenes, vehicles } from "@/data/vehicles";
import { PageHero } from "@/components/ui/PageHero";
import { Notice } from "@/components/ui/Notice";
import { InventoryBrowser, PAGE_SIZE } from "@/components/vehicles/InventoryBrowser";
import { VehicleCard } from "@/components/vehicles/VehicleCard";

export const metadata: Metadata = {
  title: "All Vehicles",
  description:
    "Browse SUVs, saloons, hatchbacks, wagons and pickups from Vozilo Motors' listings. Search and filter by make, model, price, year, transmission and fuel.",
};

export default function VehiclesPage() {
  return (
    <>
      <PageHero
        eyebrow="All vehicles"
        title={
          <>
            Vehicles for sale <em className="text-silver">in Nairobi</em>
          </>
        }
        intro="Search and refine the listings by manufacturer, model, price, year, transmission and fuel type."
        image={scenes.prestige}
        imageAlt="Toyota Land Cruiser Prado from Vozilo Motors' listings"
        crumbs={[{ label: "Home", href: "/" }, { label: "All vehicles" }]}
      />
      <section className="container-luxe py-16 sm:py-20">
        <Notice title="Listing snapshot" className="mb-10">
          These {vehicles.length} vehicles and their photographs were captured from vozilo.co.ke on 30 November 2026.
          Prices, mileage and availability may have changed—please confirm with Vozilo Motors.
        </Notice>
        <Suspense fallback={<StaticFallback />}>
          <InventoryBrowser />
        </Suspense>
      </section>
    </>
  );
}

/** Server-rendered first page shown before filters hydrate (also indexed content). */
function StaticFallback() {
  return (
    <div className="lg:pl-[calc(18rem+3.5rem)]">
      <div className="h-13 rounded-full border border-white/10 bg-charcoal" />
      <ul className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {vehicles.slice(0, PAGE_SIZE).map((v, i) => (
          <li key={v.slug}>
            <VehicleCard vehicle={v} priority={i < 3} />
          </li>
        ))}
      </ul>
    </div>
  );
}
