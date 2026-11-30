"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Scale, X } from "lucide-react";
import { formatKES, formatKm, formatNumber } from "@/lib/format";
import { useSlugList } from "@/lib/slugStore";
import type { VehicleCardData } from "@/lib/stock/types";
import { COMPARE_KEY, COMPARE_MAX } from "./CompareButton";

type Row = VehicleCardData & { title: string; listingStatus: string; engineCc: number | null; seats: number | null; duty: string | null; interior: string | null; location: string | null; features: string[] };

const rows: [string, (v: Row) => string][] = [
  ["Price", (v) => (v.price !== null ? formatKES(v.price) : "Price on request")],
  ["Year", (v) => String(v.year)],
  ["Mileage", (v) => (v.mileage !== null ? formatKm(v.mileage) : "Not stated")],
  ["Transmission", (v) => v.transmission],
  ["Fuel", (v) => v.fuel],
  ["Body", (v) => v.body],
  ["Engine", (v) => (v.engineCc ? `${formatNumber(v.engineCc)} cc` : "Not stated")],
  ["Seats", (v) => (v.seats ? String(v.seats) : "Not stated")],
  ["Colour", (v) => v.colour || "Not stated"],
  ["Condition", (v) => v.condition],
  ["Duty", (v) => v.duty ?? "Not stated"],
  ["Interior", (v) => v.interior ?? "Not stated"],
  ["Location", (v) => v.location ?? "Not stated"],
  ["Status", (v) => (v.listingStatus === "sold" ? "Sold" : v.listingStatus === "reserved" ? "Reserved" : "Available")],
];

/** Up to three vehicles side by side. Differences between them are highlighted. */
export function CompareTable() {
  const { list, ready, toggle } = useSlugList(COMPARE_KEY, COMPARE_MAX);
  const [data, setData] = useState<Row[]>([]);
  const [loaded, setLoaded] = useState("");
  const key = list.join(",");

  useEffect(() => {
    if (!ready || !key) return;
    let live = true;
    fetch(`/api/vehicles?slugs=${encodeURIComponent(key)}`)
      .then((r) => r.json())
      .then((d: { vehicles: Row[] }) => live && (setData(d.vehicles), setLoaded(key)))
      .catch(() => live && setLoaded(key));
    return () => {
      live = false;
    };
  }, [key, ready]);

  if (!ready) return <p className="mt-12 text-sm text-mist">Loading…</p>;
  const cols = list.map((s) => data.find((d) => d.slug === s)).filter((d): d is Row => Boolean(d));
  if (list.length === 0 || (loaded === key && cols.length === 0)) {
    return (
      <div className="mt-14 rounded-[1.5rem] border border-dashed border-white/15 px-6 py-20 text-center">
        <Scale aria-hidden className="mx-auto size-8 text-mist" strokeWidth={1.5} />
        <p className="mt-6 font-display text-4xl">Nothing to compare yet</p>
        <p className="mx-auto mt-3 max-w-md text-silver">Use the scale icon on up to three vehicles, then come back here to see them side by side.</p>
        <Link href="/vehicles" className="mt-8 inline-block rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink hover:bg-silver">
          Browse vehicles
        </Link>
      </div>
    );
  }
  if (loaded !== key) return <p className="mt-12 text-sm text-mist">Loading…</p>;

  return (
    <div className="mt-10 overflow-x-auto rounded-[1.25rem] border border-white/10">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 w-32 bg-ink p-4" />
            {cols.map((v) => (
              <th key={v.slug} scope="col" className="min-w-56 p-4 align-top font-normal">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-carbon">
                  <Image src={v.image} alt="" fill sizes="280px" className="object-cover" />
                </div>
                <Link href={`/vehicles/${v.slug}`} className="mt-3 block font-display text-2xl hover:underline">
                  {v.title}
                </Link>
                <button type="button" onClick={() => toggle(v.slug)} className="mt-1 inline-flex items-center gap-1 text-xs text-mist hover:text-white">
                  <X aria-hidden className="size-3" /> Remove
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, get]) => {
            const values = cols.map(get);
            const differs = new Set(values).size > 1;
            return (
              <tr key={label} className="border-t border-white/10">
                <th scope="row" className="sticky left-0 bg-ink p-4 text-xs font-semibold text-mist">
                  {label}
                </th>
                {values.map((x, i) => (
                  <td key={cols[i].slug} className={differs ? "p-4 font-semibold text-white" : "p-4 text-silver"}>
                    {x}
                  </td>
                ))}
              </tr>
            );
          })}
          <tr className="border-t border-white/10">
            <th scope="row" className="sticky left-0 bg-ink p-4 text-xs font-semibold text-mist">
              Features
            </th>
            {cols.map((v) => (
              <td key={v.slug} className="p-4 align-top text-silver">
                {v.features.length ? v.features.join(", ") : "Not stated"}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
