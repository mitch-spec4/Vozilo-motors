import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { scenes } from "@/data/vehicles";
import { business } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { BlogIndex } from "@/components/blog/BlogIndex";

export const metadata: Metadata = {
  title: "Journal",
  description: `Articles from the ${business.name} journal on car importation, bank asset finance and car care in Kenya.`,
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  return (
    <>
      <PageHero
        eyebrow="The journal"
        title={
          <>
            Automotive insight <em className="text-silver">for Kenyan drivers</em>
          </>
        }
        intro={`Importation, bank asset finance and car care, from the ${business.name} journal.`}
        image={scenes.harrier}
        imageAlt=""
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="container-luxe">
          <BlogIndex posts={posts} />
        </div>
      </section>
    </>
  );
}
