import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { dealerNav, primaryNav, whatsappUrl } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings/site";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { NewsletterForm } from "./NewsletterForm";

/** Isolates the one "current time" read on the page so the rest of the footer still prerenders statically. */
async function currentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

const services = [
  { label: "All Vehicles", href: "/vehicles" },
  { label: "Import on Behalf", href: "/import-on-behalf" },
  { label: "Sale on Behalf", href: "/sale-on-behalf" },
  { label: "Sell your car", href: "/sell" },
  { label: "Car Loan Calculator", href: "/car-loan-calculator" },
  { label: "Saved vehicles", href: "/saved" },
  { label: "Track a request", href: "/track" },
  { label: "Customer reviews", href: "/reviews" },
];

export async function Footer() {
  const [{ business, logoUrl }, year] = await Promise.all([getSiteSettings(), currentYear()]);
  return (
    <footer className="border-t hairline bg-ink">
      <div className="container-luxe">
        <div className="grid gap-14 py-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Logo logoUrl={logoUrl} name={business.name} />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-mist">{business.tagline}.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(`Hello ${business.name}, I would like to make an enquiry.`, business.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gold px-5 py-3 text-[0.8125rem] font-semibold text-ink transition-colors hover:bg-brand-gold-light"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
              {business.facebookUrl && (
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-[0.8125rem] font-semibold transition-colors hover:border-white"
                >
                  Facebook <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              )}
            </div>
          </div>

          <FooterColumn title="Explore" links={[{ label: "Home", href: "/" }, ...primaryNav]} />
          <FooterColumn title="Services" links={services} />
          <FooterColumn title="Dealers" links={dealerNav} />

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-mist">Visit &amp; contact</h2>
            <ul className="mt-6 space-y-4 text-sm text-silver">
              <li className="flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-mist" />
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  {business.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-mist" />
                <a href={business.phoneHref} className="hover:text-white">
                  {business.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-mist" />
                <a href={`mailto:${business.email}`} className="hover:text-white">
                  {business.email}
                </a>
              </li>
              {business.openingHours && (
                <li className="flex gap-3">
                  <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-mist" />
                  <span>{business.openingHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="grid gap-10 border-t hairline py-12 md:grid-cols-2">
          <NewsletterForm />
          <p className="text-sm leading-relaxed text-mist md:max-w-md md:justify-self-end">
            Dealers and private sellers can{" "}
            <Link href="/account" className="text-silver underline underline-offset-4 hover:text-white">
              create a free account
            </Link>{" "}
            to post vehicles for our team to review.
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t hairline py-8 text-xs leading-relaxed text-mist md:flex-row md:items-center md:justify-between">
          <p>© {year} {business.legalName}. All rights reserved.</p>
          <p className="shrink-0">
            <Link href="/careers" className="underline hover:text-white">
              Careers
            </Link>{" "}
            ·{" "}
            <Link href="/terms" className="underline hover:text-white">
              Terms
            </Link>{" "}
            ·{" "}
            <Link href="/privacy" className="underline hover:text-white">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="lg:col-span-2">
      <h2 className="eyebrow text-mist">{title}</h2>
      <ul className="mt-6 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-silver transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
