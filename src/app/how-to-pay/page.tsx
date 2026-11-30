import type { Metadata } from "next";
import { BadgeCheck, CircleHelp, Smartphone } from "lucide-react";
import { scenes } from "@/data/vehicles";
import { business, needsConfirmation } from "@/lib/site";
import { formatNumber, cn } from "@/lib/format";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Notice } from "@/components/ui/Notice";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How to Pay for Postings",
  description:
    "Costs for vehicle listings, featured listings and advertising on Vozilo Motors, and how to pay by M-Pesa Paybill.",
};

type Row = {
  product: string;
  detail: string;
  price: string;
  status: "verified" | "confirm";
  source?: string;
};

const rows: Row[] = [
  {
    product: "Standard vehicle listing",
    detail: "Post your car for sale on the website.",
    price: "Free",
    status: "verified",
    source: "“Sell Your Car Free” in the live site header. Listing duration not published.",
  },
  {
    product: "Featured listing — 30 days",
    detail: "Stays at the top of its category page for 30 days.",
    price: `KES ${formatNumber(business.payment.featured30Days)}`,
    status: "verified",
    source: "Dealers' Corner page, “Cost of Featured Posts”.",
  },
  {
    product: "Featured listing — 15 days",
    detail: "Stays at the top of its category page for 15 days.",
    price: `KES ${formatNumber(business.payment.featured15Days)}`,
    status: "verified",
    source: "Dealers' Corner page, “Cost of Featured Posts”.",
  },
  {
    product: "Partner package",
    detail: "Unlimited postings for 6 months, banner advert, logo on postings and newsletter mentions for 3 months.",
    price: "Not published",
    status: "confirm",
    source: "Benefits listed on the Partners page; no price shown.",
  },
  {
    product: "Banner advertising",
    detail: "Banner advert and website link on the site.",
    price: "Not published",
    status: "confirm",
    source: "Only mentioned as part of the partner package.",
  },
];

const steps = [
  "Go to M-Pesa and select “Lipa na M-Pesa”, then “Paybill”.",
  `Enter ${business.payment.paybill} as the Business Number.`,
  "Enter your phone number as the Account Number.",
  "Enter the exact amount for the package you have chosen.",
  "Enter your M-Pesa PIN and confirm the payment.",
];

export default function HowToPayPage() {
  return (
    <>
      <PageHero
        eyebrow="Dealers · Payments"
        title={
          <>
            How to pay <em className="text-silver">for postings</em>
          </>
        }
        intro="Featured cars stay in front and on top of their category, so buyers see them first—leading to more engagement and faster sales."
        image={scenes.tailLight}
        imageAlt="Toyota Land Cruiser Prado tail light from a Vozilo Motors listing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Dealers" }, { label: "How to pay" }]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Pricing"
            title="Listings, featured listings and advertising"
            intro="Prices marked as verified were taken from the live vozilo.co.ke website. Anything else must be confirmed with Vozilo Motors."
          />

          {/* Table on larger screens, cards on mobile */}
          <Reveal className="mt-14 hidden overflow-hidden rounded-[1.25rem] border border-white/10 md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Posting and advertising prices</caption>
              <thead className="bg-charcoal text-xs uppercase tracking-[0.18em] text-mist">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Product</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Price</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Status</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((r) => (
                  <tr key={r.product} className="align-top transition-colors hover:bg-white/[0.02]">
                    <th scope="row" className="px-6 py-6 font-normal">
                      <span className="block font-display text-2xl">{r.product}</span>
                      <span className="mt-1 block text-mist">{r.detail}</span>
                    </th>
                    <td className="whitespace-nowrap px-6 py-6 text-lg font-semibold">{r.price}</td>
                    <td className="px-6 py-6">
                      <Status status={r.status} />
                    </td>
                    <td className="px-6 py-6 text-xs leading-relaxed text-mist">{r.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:hidden">
            {rows.map((r) => (
              <li key={r.product} className="rounded-[1.25rem] border border-white/10 bg-charcoal p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl">{r.product}</h3>
                  <p className="shrink-0 font-semibold">{r.price}</p>
                </div>
                <p className="mt-2 text-sm text-mist">{r.detail}</p>
                <div className="mt-4">
                  <Status status={r.status} />
                </div>
                <p className="mt-3 text-xs text-mist">{r.source}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24 text-ink sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHeading tone="light" eyebrow="Payment by M-Pesa" title="Pay via Paybill" />
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-ink p-6 text-white">
                <p className="text-xs text-mist">Paybill business number</p>
                <p className="mt-2 font-display text-4xl tracking-wide">{business.payment.paybill}</p>
              </div>
              <div className="rounded-2xl border border-ink/15 p-6">
                <p className="text-xs text-graphite">Account number</p>
                <p className="mt-2 font-display text-2xl leading-tight">Your phone number</p>
              </div>
            </div>
            <Notice tone="light" className="mt-8" title="Before you pay">
              Confirm the paybill number and amount with Vozilo Motors before paying. This concept site cannot receive
              or verify payments.
            </Notice>
          </div>
          <Reveal>
            <ol className="space-y-px overflow-hidden rounded-[1.25rem] border border-ink/10 bg-ink/10">
              {steps.map((s, i) => (
                <li key={s} className="flex items-start gap-5 bg-white p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-display text-lg text-white">
                    {i + 1}
                  </span>
                  <p className="pt-2 leading-relaxed">{s}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 flex items-center gap-2 text-sm text-graphite">
              <Smartphone aria-hidden className="size-4" /> For help, call{" "}
              <a href={business.dealersPhoneHref} className="font-semibold text-ink underline underline-offset-4">
                {business.dealersPhoneDisplay}
              </a>{" "}
              or write to{" "}
              <a href={`mailto:${business.dealersEmail}`} className="font-semibold text-ink underline underline-offset-4">
                {business.dealersEmail}
              </a>
            </p>
            <p className="mt-2 text-xs text-graphite">{needsConfirmation.dealerAltPhones}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 text-center sm:py-28">
        <div className="container-luxe">
          <SectionHeading align="center" eyebrow="Dealers" title="Become a Vozilo partner" />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/partners#register">Register as a dealer</ButtonLink>
            <ButtonLink href="/partners" variant="outline">
              Partner benefits
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function Status({ status }: { status: Row["status"] }) {
  const verified = status === "verified";
  const Icon = verified ? BadgeCheck : CircleHelp;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold",
        verified ? "border-white/30 text-white" : "border-amber-300/40 text-amber-200",
      )}
    >
      <Icon aria-hidden className="size-3.5" />
      {verified ? "Verified from vozilo.co.ke" : "Needs confirmation"}
    </span>
  );
}
