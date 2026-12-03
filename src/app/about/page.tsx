import type { Metadata } from "next";
import Image from "next/image";
import { scenes } from "@/data/vehicles";
import { addressShort } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings/site";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SceneImage } from "@/components/ui/PlaceholderPhoto";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getSiteSettings();
  return { title: "About Us", description: `${business.name} sources, imports and sells vehicles, and imports and sells on behalf of clients, from Nairobi.` };
}

const sources = ["Japan", "UK", "Germany", "Dubai", "South Africa", "Thailand"];

const values = [
  { title: "We listen", body: "Understanding what you need before recommending a vehicle." },
  { title: "Fair pricing", body: "Pricing the team works to keep competitive for buyers." },
  { title: "Customer service", body: "A team committed to customer satisfaction, start to finish." },
  { title: "Ethical business", body: "Ethical practice, with honest dealing and clear communication." },
];

const photos = [
  { src: "/images/scenes/saloon-sedan.jpg", alt: "" },
  { src: "/images/scenes/hatchback.jpg", alt: "" },
  { src: "/images/scenes/dashboard.jpg", alt: "" },
  { src: "/images/scenes/speedometer-detail.jpg", alt: "" },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const { business } = settings;
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Welcome to <em className="text-silver">{business.name}</em>
          </>
        }
        intro={`${business.name} welcomes you as a buyer. Your satisfaction is our priority.`}
        image={scenes.cx5}
        imageAlt=""
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
      />

      <section className="py-24 sm:py-32">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="A Nairobi dealership that imports, sells and sells on behalf"
              intro={settings.about.intro}
            />
            <p className="mt-8 max-w-2xl leading-relaxed text-silver">
              Our listings include vehicles from overseas sellers as well as in-country sellers.
            </p>
          </div>
          <Reveal>
            <ul className="mx-auto grid max-w-[28rem] grid-cols-2 gap-3 sm:gap-4">
              {photos.map((p, i) => (
                <li key={p.src} className={i % 2 === 1 ? "mt-8" : ""}>
                  <SceneImage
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
          <SectionHeading eyebrow="Why choose us" title="What the team stands for" />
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

      {settings.team.length > 0 && (
        <section className="py-24 sm:py-32">
          <div className="container-luxe">
            <SectionHeading eyebrow="The people" title="Meet the team" />
            <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {settings.team.map((m) => (
                <Reveal as="li" key={m.name} className="rounded-[1.25rem] border border-white/10 bg-charcoal p-8">
                  <div className="relative size-20 overflow-hidden rounded-full bg-ink">
                    {m.photoUrl ? (
                      <Image src={m.photoUrl} alt="" fill sizes="80px" className="object-cover" />
                    ) : (
                      <div className="grid size-full place-items-center font-display text-2xl text-mist">{m.name.trim().charAt(0).toUpperCase() || "?"}</div>
                    )}
                  </div>
                  <h3 className="mt-6 font-display text-2xl">{m.name}</h3>
                  {m.title && <p className="mt-1 text-sm text-mist">{m.title}</p>}
                  {m.bio && <p className="mt-4 text-sm leading-relaxed text-silver">{m.bio}</p>}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t hairline py-24 text-center sm:py-28">
        <div className="container-luxe">
          <SectionHeading align="center" eyebrow="Get in touch" title="Visit us" intro={addressShort(business.addressLines)} />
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
