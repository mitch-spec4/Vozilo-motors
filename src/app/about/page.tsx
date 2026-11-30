import type { Metadata } from "next";
import Image from "next/image";
import { scenes } from "@/data/vehicles";
import { business } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Vozilo Motors Ltd imports and sells vehicles from Japan, the UK, Germany, Dubai, South Africa and Thailand, and imports and sells on behalf of clients. Based in Kilimani, Nairobi.",
};

const sources = ["Japan", "UK", "Germany", "Dubai", "South Africa", "Thailand"];

const values = [
  { title: "We listen", body: "Understanding what you need before recommending a vehicle." },
  { title: "Competitive prices", body: "Pricing that the team aims to keep competitive for buyers." },
  { title: "Customer service", body: "A team of experienced professionals committed to customer satisfaction." },
  { title: "Ethical business", body: "Ethical practice, with continued support for each other and teamwork." },
];

const photos = [
  { src: "/images/site/about-1.jpg", alt: "Front of a dark BMW sports saloon" },
  { src: "/images/site/about-2.jpg", alt: "Driver at the wheel of a car" },
  { src: "/images/site/about-3.jpg", alt: "Smiling woman holding a card from a convertible" },
  { src: "/images/site/about-4.jpg", alt: "Close-up of a car speedometer" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Welcome to <em className="text-silver">Vozilo Motors</em>
          </>
        }
        intro="Vozilo Motors welcomes you as a buyer. Your satisfaction is the dealership's stated priority."
        image={scenes.cx5}
        imageAlt="Black Mazda CX-5 from a Vozilo Motors listing"
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A Nairobi dealership that imports, sells and sells on behalf"
              intro={
                <>
                  Vozilo Motors Limited, formerly known as Kegeco International Limited, was started in 2013 under the
                  laws of Kenya. It deals in importation on behalf, importation and sales, and sales on behalf, among
                  other services.
                </>
              }
            />
            <p className="mt-8 max-w-2xl leading-relaxed text-silver">
              The dealership is on Ralph Bunche Road, a few metres from Nairobi Hospital in Kilimani. Its listings
              include vehicles from overseas sellers as well as in-country sellers.
            </p>
            <p className="mt-4 text-xs text-mist">Company history as published in the Vozilo Motors blog.</p>
          </div>
          <Reveal>
            <ul className="mx-auto grid max-w-[28rem] grid-cols-2 gap-3 sm:gap-4">
              {photos.map((p, i) => (
                <li key={p.src} className={i % 2 === 1 ? "mt-8" : ""}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={228}
                    height={228}
                    sizes="(min-width: 640px) 228px, 45vw"
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="border-y hairline bg-charcoal py-24 sm:py-32">
        <div className="container-luxe grid gap-6 lg:grid-cols-3">
          <Reveal className="rounded-[1.5rem] border border-white/10 bg-ink p-8 sm:p-10">
            <p className="eyebrow text-mist">What we do</p>
            <p className="mt-6 font-display text-3xl leading-snug">
              We import and sell quality motor vehicles, and import and sell on behalf of clients.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {sources.map((s) => (
                <li key={s} className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-silver">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-mist">…among other places.</p>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[1.5rem] border border-white/10 bg-ink p-8 sm:p-10">
            <p className="eyebrow text-mist">Our mission</p>
            <p className="mt-6 font-display text-3xl leading-snug">
              Delivering the best service to our clients and putting a smile on their face as we surpass their
              expectations.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="rounded-[1.5rem] border border-white/10 bg-ink p-8 sm:p-10">
            <p className="eyebrow text-mist">Our vision</p>
            <p className="mt-6 font-display text-3xl leading-snug">
              To be a premier car dealer company in Kenya and in Africa, with an international reputation for quality
              service delivery.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Why choose us"
            title="What the team says it stands for"
            intro="Values taken from the About Us page of the existing Vozilo Motors website."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="bg-ink p-8">
                <p className="font-display text-5xl text-mist">0{i + 1}</p>
                <h3 className="mt-8 font-display text-3xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t hairline py-24 text-center sm:py-28">
        <div className="container-luxe">
          <SectionHeading align="center" eyebrow="Get in touch" title="Visit us in Kilimani" intro={business.addressShort} />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact">Contact us</ButtonLink>
            <ButtonLink href="/vehicles" variant="outline">
              Browse vehicles
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
