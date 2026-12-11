import type { Metadata } from "next";
import { listProducts } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductsCatalogueClient } from "@/components/ProductsCatalogueClient";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fire Protection Equipment Catalogue",
  description:
    "Browse CO2 fire extinguishers, ABC Dry Powder units, Mechanical Foam extinguishers, and Water-Mist suppression equipment supplied by Perfect Fire Engineers.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Fire Protection Equipment Catalogue | Perfect Fire Engineers",
    description:
      "Browse CO2, ABC Dry Powder, Mechanical Foam, and Water-Mist fire suppression equipment.",
    url: "/products",
    images: ["/images/product-co2-extinguisher.jpg"],
  },
};

export default async function ProductsPage() {
  const products = await listProducts(false);

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />

      <section className="bg-[#101C2C] text-white py-14 sm:py-18 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">
            Fire Protection Equipment Catalogue
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            Explore our core fire extinguisher and suppression categories. Model-level
            technical datasheets, BIS/ISI documentation, and formal B2B pricing are
            issued upon quotation request.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductsCatalogueClient products={products} />
        </div>
      </section>
    </PublicShell>
  );
}
