import type { Metadata } from "next";
import { posts } from "@/data/posts";
import { scenes } from "@/data/vehicles";
import { PageHero } from "@/components/ui/PageHero";
import { Notice } from "@/components/ui/Notice";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Journal",
  description: "Guides on car importation, bank asset finance, buying and ownership in Kenya (sample articles).",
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
        intro="Importation, financing, buying guides and ownership advice."
        image={scenes.harrier}
        imageAlt="Toyota Harrier from a Vozilo Motors listing"
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-luxe">
          <Notice title="Sample content" className="mb-14">
            These are sample articles written for the concept design. They will be replaced with articles approved by
            Vozilo Motors.
          </Notice>
          <BlogIndex posts={posts} />
        </div>
      </section>
    </>
  );
}
