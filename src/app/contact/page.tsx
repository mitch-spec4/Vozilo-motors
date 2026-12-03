import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { scenes } from "@/data/vehicles";
import { whatsappUrl } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { contactFields } from "@/lib/forms/definitions";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export async function generateMetadata(): Promise<Metadata> {
  const { business } = await getSiteSettings();
  return { title: "Contact Us", description: `Contact ${business.name} on ${business.phoneDisplay} or ${business.email}, or visit ${business.addressLines.join(", ")}.` };
}

export default async function ContactPage() {
  const { business, contact, faqs } = await getSiteSettings();
  const cards = [
    { icon: Phone, label: "Call", value: business.phoneDisplay, href: business.phoneHref },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: business.phoneDisplay,
      href: whatsappUrl(`Hello ${business.name}, I would like to make an enquiry.`, business.whatsappNumber),
      external: true,
    },
    { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}` },
    { icon: MapPin, label: "Directions", value: "Open in Google Maps", href: business.mapsUrl, external: true },
    ...(business.openingHours ? [{ icon: Clock, label: "Opening hours", value: business.openingHours, href: undefined }] : []),
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Get in touch"
        intro={contact.intro}
        image={scenes.pajeroWhite}
        imageAlt=""
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-luxe">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <Reveal as="li" key={c.label} delay={i * 0.06}>
                {c.href ? (
                  <a
                    href={c.href}
                    {...("external" in c && c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full flex-col justify-between gap-10 rounded-[1.25rem] border border-white/10 bg-charcoal p-6 transition-colors hover:border-white/40"
                  >
                    <div className="flex items-center justify-between">
                      <c.icon aria-hidden className="size-5 text-silver" />
                      <ArrowUpRight aria-hidden className="size-4 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-mist">{c.label}</p>
                      <p className="mt-1 break-words font-semibold">{c.value}</p>
                    </div>
                  </a>
                ) : (
                  <div className="flex h-full flex-col justify-between gap-10 rounded-[1.25rem] border border-white/10 bg-charcoal p-6">
                    <c.icon aria-hidden className="size-5 text-silver" />
                    <div>
                      <p className="text-xs text-mist">{c.label}</p>
                      <p className="mt-1 break-words font-semibold">{c.value}</p>
                    </div>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl">Our location</h2>
              <address className="mt-6 not-italic leading-relaxed text-silver">
                {business.legalName}
                {business.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative mt-8 block overflow-hidden rounded-[1.25rem] border border-white/10"
              >
                {/* Stylised map placeholder: avoids loading third-party map embeds. */}
                <div
                  aria-hidden
                  className="aspect-[4/3] bg-charcoal"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(32deg, transparent 47%, rgba(255,255,255,.18) 47.5%, rgba(255,255,255,.18) 49%, transparent 49.5%), linear-gradient(-58deg, transparent 58%, rgba(255,255,255,.12) 58.5%, rgba(255,255,255,.12) 59.5%, transparent 60%)",
                    backgroundSize: "28px 28px, 28px 28px, 100% 100%, 100% 100%",
                  }}
                />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="flex flex-col items-center gap-3">
                    <span className="grid size-14 place-items-center rounded-full bg-white text-ink shadow-2xl transition-transform duration-500 group-hover:scale-110">
                      <MapPin aria-hidden className="size-6" />
                    </span>
                    <span className="rounded-full bg-ink/80 px-4 py-2 text-xs font-semibold backdrop-blur">{business.addressLines[0]} — open in Google Maps</span>
                  </span>
                </div>
              </a>

              {faqs.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-display text-3xl">Frequently asked</h2>
                  <dl className="mt-6 space-y-5">
                    {faqs.map((f) => (
                      <div key={f.q}>
                        <dt className="font-semibold">{f.q}</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-silver">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            <div className="rounded-[1.25rem] border border-white/10 bg-charcoal p-6 sm:p-10">
              <h2 className="font-display text-4xl">Leave a message</h2>
              <p className="mt-2 text-sm text-mist">We will use your details only to respond to your enquiry.</p>
              <EnquiryForm kind="contact" className="mt-8" subject="Website enquiry" fields={contactFields} submitLabel="Send message" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
