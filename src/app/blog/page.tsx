import type { Metadata } from "next";
import { listArticles, listCategories } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogListClient } from "@/components/BlogListClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fire Safety Insights & Technical Guides",
  description:
    "Educational fire safety articles covering extinguisher types, CO2 vs ABC Dry Powder, BIS IS 15683 & IS 2190 standards, NBC 2016 Part 4, and warehouse fire safety.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Fire Safety Insights & Technical Guides | Perfect Fire Engineers",
    description:
      "Educational fire safety guides aligned with BIS IS 15683:2018, IS 2190:2024, and NBC 2016 Part 4.",
    url: "/blog",
    images: ["/images/blog-fire-classes.jpg"],
  },
};

export default async function BlogPage() {
  const articles = await listArticles({ includeDrafts: false });
  const categories = await listCategories();

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog & Insights", path: "/blog" },
        ])}
      />

      <section className="bg-[#101C2C] text-white py-14 sm:py-18 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Blog" }]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">
            Fire Safety Insights &amp; Engineering Guides
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            Technical guides, extinguisher comparisons, and Indian standards
            references designed to help facilities make informed safety decisions.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogListClient articles={articles} categories={categories} />
        </div>
      </section>
    </PublicShell>
  );
}
