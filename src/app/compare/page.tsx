import type { Metadata } from "next";
import { CompareTable } from "@/components/vehicles/CompareTable";

export const metadata: Metadata = {
  title: "Compare vehicles",
  description: "Up to three vehicles side by side.",
  robots: { index: false, follow: false },
};

export default function ComparePage() {
  return (
    <section className="container-luxe pb-24 pt-36 sm:pt-44">
      <p className="eyebrow text-mist">Side by side</p>
      <h1 className="mt-3 font-display text-5xl sm:text-6xl">Compare vehicles</h1>
      <p className="mt-4 max-w-xl text-silver">Kept in this browser only. Differences between the vehicles are shown in bold.</p>
      <CompareTable />
    </section>
  );
}
