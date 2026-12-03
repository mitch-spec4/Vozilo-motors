import type { Post } from "@/data/posts";
import { allowIndexing, siteUrl } from "./site";
import { vehicleTitle, type Vehicle } from "./stock/types";
import { isPlaceholder } from "@/components/ui/PlaceholderPhoto";
import type { BusinessSettings } from "./settings/site";

/** Structured data (schema.org). Only facts that are on the page or in the listing are included; nothing is invented. */
const abs = (path: string) => new URL(path, siteUrl).toString();
const ctx = { "@context": "https://schema.org" } as const;

export const websiteLd = (business: BusinessSettings) => ({
  ...ctx,
  "@type": "WebSite",
  name: business.name,
  url: siteUrl,
  potentialAction: { "@type": "SearchAction", target: `${siteUrl}/search?q={search_term_string}`, "query-input": "required name=search_term_string" },
});

/** Describes the dealership itself, so it is only published once indexing is switched on. */
export const dealerLd = (business: BusinessSettings) =>
  allowIndexing
    ? {
        ...ctx,
        "@type": "AutoDealer",
        name: business.name,
        url: siteUrl,
        telephone: business.phoneDisplay,
        email: business.email,
        address: { "@type": "PostalAddress", streetAddress: business.addressLines[0], addressLocality: "Nairobi", addressCountry: "KE" },
        ...(business.facebookUrl ? { sameAs: [business.facebookUrl] } : {}),
      }
    : null;

const availability = { published: "InStock", reserved: "LimitedAvailability", sold: "SoldOut", pending: "OutOfStock", rejected: "OutOfStock" } as const;

export const vehicleLd = (v: Vehicle) => ({
  ...ctx,
  "@type": "Car",
  name: vehicleTitle(v),
  url: abs(`/vehicles/${v.slug}`),
  brand: { "@type": "Brand", name: v.make },
  model: v.model,
  vehicleModelDate: String(v.year),
  bodyType: v.body,
  color: v.colour || undefined,
  fuelType: v.fuel,
  vehicleTransmission: v.transmission,
  itemCondition: `https://schema.org/${v.condition === "New" ? "NewCondition" : "UsedCondition"}`,
  ...(v.images.some((i) => !isPlaceholder(i)) ? { image: v.images.filter((i) => !isPlaceholder(i)).slice(0, 6).map(abs) } : {}),
  ...(v.mileage !== null ? { mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileage, unitCode: "KMT" } } : {}),
  ...(v.engineCc ? { vehicleEngine: { "@type": "EngineSpecification", engineDisplacement: { "@type": "QuantitativeValue", value: v.engineCc, unitCode: "CMQ" } } } : {}),
  ...(v.price !== null ? { offers: { "@type": "Offer", price: v.price, priceCurrency: "KES", availability: `https://schema.org/${availability[v.status]}`, url: abs(`/vehicles/${v.slug}`) } } : {}),
});

export const articleLd = (p: Post, business: BusinessSettings) => ({
  ...ctx,
  "@type": "Article",
  headline: p.title,
  description: p.excerpt,
  datePublished: p.date,
  ...(isPlaceholder(p.image) ? {} : { image: abs(p.image) }),
  mainEntityOfPage: abs(`/blog/${p.slug}`),
  author: { "@type": "Organization", name: business.name },
});

export const breadcrumbLd = (trail: [name: string, path: string][]) => ({
  ...ctx,
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
