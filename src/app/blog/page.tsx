import type { Metadata } from "next";
import { posts } from "@/data/posts";
import { scenes } from "@/data/vehicles";
import { PageHero } from "@/components/ui/PageHero";
import { Notice } from "@/components/ui/Notice";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Journal",
  description: "Articles from the Vozilo Motors blog on car importation, bank asset finance and car care in Kenya.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="The journal"
        title={
          <>
            Automotive insight <em className="text-silver">for Kenyan drivers</em>
          </>
        }
        intro="Importation, bank asset finance and car care, from the Vozilo Motors blog."
        image={scenes.harrier}
        imageAlt="Toyota Harrier from a Vozilo Motors listing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-luxe">
          <Notice title="From the Vozilo Motors blog" className="mb-14">
            These six articles were published on vozilo.co.ke between 2020 and 2024. Regulations, rates and requirements
            may have changed since—please confirm current details with Vozilo Motors.
          </Notice>
          <BlogIndex posts={posts} />
        </div>
      </section>
    </>
  );
}
