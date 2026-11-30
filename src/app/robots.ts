import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// This is a concept redesign: ask crawlers not to index it so it is never confused with the real website.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: ["/", "/admin", "/api", "/account", "/media", "/newsletter", "/search", "/saved"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
