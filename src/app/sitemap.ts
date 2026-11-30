import type { MetadataRoute } from "next";
import { getPublishedVehicles } from "@/lib/stock/queries";
import { posts } from "@/data/posts";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const vehicles = await getPublishedVehicles();
  const pages = [
    "",
    "/vehicles",
    "/about",
    "/import-on-behalf",
    "/sale-on-behalf",
    "/partners",
    "/how-to-pay",
    "/car-loan-calculator",
    "/blog",
    "/contact",
    "/privacy",
    "/terms",
    "/careers",
    "/saved",
  ];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}` })),
    ...vehicles.map((v) => ({ url: `${siteUrl}/vehicles/${v.slug}`, lastModified: v.updatedAt })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
