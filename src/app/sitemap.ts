import type { MetadataRoute } from "next";
import { vehicles } from "@/data/vehicles";
import { posts } from "@/data/posts";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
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
  ];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p}` })),
    ...vehicles.map((v) => ({ url: `${siteUrl}/vehicles/${v.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
