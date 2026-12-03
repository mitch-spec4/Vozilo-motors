import type { Metadata } from "next";
import { Camera, ClipboardCheck, MessagesSquare, ShieldCheck } from "lucide-react";
import { scenes } from "@/data/vehicles";
import { whatsappUrl } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings/site";
import { mpesaMode } from "@/lib/payments/mpesa";
import { getProduct } from "@/lib/payments/store";
import { PageHero } from "@/components/ui/PageHero";
import { ProcessTimeline } from "@/components/ui/ProcessTimeline";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { Reveal } from "@/components/ui/Reveal";
import { SaleListingFlow } from "@/components/forms/SaleListingFlow";
import { formatKES } from "@/lib/format";
import { saleFields } from "@/lib/forms/definitions";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getSiteSettings();
  return { title: "Sale on Behalf", description: `Sell your car through ${business.name} in Nairobi. Submit your vehicle details and let the team present it to buyers.` };
}

const benefits = [
  {
    icon: MessagesSquare,
    title: "Enquiries handled for you",
    body: "Buyers contact the dealership rather than calling your personal number at all hours.",
  },
  {
    icon: Camera,
    title: "Presented to buyers",
    body: "Your vehicle is listed alongside the dealership's stock where buyers are already searching.",
  },
  {
    icon: ClipboardCheck,
    title: "Option to feature",
    body: "Boost a listing to featured so it stays at the top of its category for 15 or 30 days.",
  },
  {
    icon: ShieldCheck,
    title: "A central location",
    body: "Viewings can be arranged through an established dealership in Nairobi.",
  },
];

export default async function SalePage() {
  const { business } = await getSiteSettings();
  const fee = (await getProduct("sale-listing-fee"))?.price ?? 0;
  const mode = mpesaMode();
  return (
    <>
      <PageHero
        eyebrow="Sale on behalf"
        title={
          <>
            Sell your car <em className="text-silver">with us</em>
          </>
        }
        intro={`${business.name} sells vehicles on behalf of their owners. Share your car's details and the team will be in touch to discuss listing it.`}
        image={scenes.landCruiserBeige}
        imageAlt=""
        crumbs={[{ label: "Home", href: "/" }, { label: "Sale on behalf" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#submit-vehicle">Submit your vehicle</ButtonLink>
          <ButtonLink href={whatsappUrl("Hello, I'd like to sell my car through you.", business.whatsappNumber)} variant="outline">
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why sell through a dealer"
            title="Less hassle, better presentation"
            intro={`A one-time ${formatKES(fee)} fee books your vehicle's review once you submit your details below. Featured placement, so it stays at the top of its category, is available at an extra cost.`}
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="rounded-[1.25rem] border border-white/10 bg-charcoal p-7">
                <b.icon aria-hidden className="size-6 text-silver" strokeWidth={1.5} />
                <h3 className="mt-8 font-display text-2xl">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{b.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y hairline bg-charcoal py-24 sm:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <SectionHeading eyebrow="How it works" title="From submission to sale" />
            <Notice className="mt-10" title="Process to be confirmed">
              The listing fee below can be changed any time in Admin → Payments. The dealership&apos;s own sale
              commission and handover terms are still a starter outline — adjust that wording in
              Admin → Settings → Pages once they are decided.
            </Notice>
          </div>
          <ProcessTimeline
            steps={[
              { title: "Submit your vehicle", body: <p>Share the make, model, year, mileage, condition and your asking price using the form below, by WhatsApp or by email.</p> },
              { title: "Pay the listing fee", body: <p>A one-time {formatKES(fee)} fee books your vehicle&apos;s review, paid by M-Pesa right after you submit.</p> },
              { title: "Vehicle review", body: <p>The sales team reviews your vehicle on the date you&apos;re given, and discusses pricing guidance and how it will be listed.</p> },
              { title: "Listed, enquiries and handover", body: <p>Your car is listed and buyer enquiries are handled by the dealership. Viewings and the sale are coordinated with you, through to the NTSA transfer of ownership.</p> },
            ]}
          />
        </div>
      </section>

      <section id="submit-vehicle" className="scroll-mt-24 bg-white py-24 text-ink sm:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <div>
            <SectionHeading
              tone="light"
              eyebrow="Vehicle submission"
              title="Tell us about your car"
              intro={`Clear, honest details help the team give accurate guidance. A one-time ${formatKES(fee)} fee to book your review is paid by M-Pesa right after you submit.`}
            />
            <p className="mt-8 text-sm text-graphite">
              Prefer to talk? Call{" "}
              <a href={business.phoneHref} className="font-semibold text-ink underline underline-offset-4">
                {business.phoneDisplay}
              </a>
              .
            </p>
          </div>
          <SaleListingFlow fields={saleFields} fee={fee} mode={mode} />
        </div>
      </section>

      <section className="py-24 text-center sm:py-28">
        <div className="container-luxe">
          <SectionHeading align="center" eyebrow="Ready when you are" title="Talk to the sales team today" />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={whatsappUrl("Hello, I'd like to sell my car through you.", business.whatsappNumber)}>WhatsApp us</ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Contact details
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
