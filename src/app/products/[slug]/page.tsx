import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, getSiteSettings, listArticles, listProducts } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { ProductGallery } from "@/components/ProductGallery";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Flame, ShieldCheck, Info } from "lucide-react";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug, false);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.shortDescription,
      images: product.primaryImage ? [{ url: product.primaryImage }] : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug, false);
  if (!product) {
    notFound();
  }

  const settings = await getSiteSettings();
  const relatedProducts = (await listProducts(false))
    .filter((p) => p.id !== product.id)
    .slice(0, 3);
  const relatedGuides = (await listArticles({ includeDrafts: false }))
    .filter((a) => a.contentHtml.includes(`/products/${product.slug}`))
    .slice(0, 3);

  const gallery =
    product.galleryImages.length > 0
      ? product.galleryImages
      : product.primaryImage
        ? [product.primaryImage]
        : [];

  return (
    <PublicShell>
      <AnalyticsTracker
        eventType="product_view"
        path={`/products/${product.slug}`}
        sourceSlug={product.slug}
      />
      <JsonLd data={buildProductJsonLd(product, settings)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />

      {/* Top Breadcrumb Bar */}
      <div className="bg-[#101C2C] text-white py-6 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: product.name },
            ]}
          />
        </div>
      </div>

      {/* Main Product Detail */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Gallery */}
            <div className="lg:col-span-6">
              <ProductGallery images={gallery} alt={product.name} />
            </div>

            {/* Product Summary & Key Metadata */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs px-2.5 py-1 bg-[#F2F5F7] border border-[#D8E0E8] text-[#17283B]">
                    {product.productType || product.category}
                  </span>
                  {product.fireClasses.map((fc) => (
                    <span
                      key={fc}
                      className="inline-flex items-center gap-1 font-mono text-xs px-2.5 py-1 bg-[#D93636]/10 border border-[#D93636]/30 text-[#B91C1C]"
                    >
                      <Flame className="w-3 h-3" />
                      {fc}
                    </span>
                  ))}
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">
                  {product.name}
                </h1>

                <p className="text-base text-[#202A35] leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Core Attribute Grid */}
              <div className="border border-[#D8E0E8] divide-y divide-[#D8E0E8] bg-[#F2F5F7]">
                <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#17283B]">Product Type</span>
                  <span className="sm:col-span-2 text-[#202A35]">
                    {product.productType}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#17283B]">Capacity Range</span>
                  <span className="sm:col-span-2 text-[#202A35]">
                    {product.capacity}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#17283B]">
                    Vessel Material
                  </span>
                  <span className="sm:col-span-2 text-[#202A35]">
                    {product.material}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#17283B]">
                    Extinguishing Agent
                  </span>
                  <span className="sm:col-span-2 text-[#202A35]">
                    {product.extinguishingAgent}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                  <span className="font-semibold text-[#17283B]">
                    Applicable Standards
                  </span>
                  <span className="sm:col-span-2 font-mono text-xs text-[#101C2C]">
                    {product.applicableStandards.join(" · ")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#product-enquiry"
                  className="inline-flex items-center justify-center min-h-[44px] px-7 py-3.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
                >
                  Request a Quote
                </a>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3.5 text-sm font-semibold text-[#101C2C] border border-[#CBD5E1] hover:border-[#101C2C] rounded-sm transition-colors"
                >
                  All Equipment Categories
                </Link>
              </div>
            </div>
          </div>

          {/* Technical Specifications & Usage Guidance */}
          <div className="mt-14 pt-12 border-t border-[#D8E0E8] grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                Technical Reference &amp; Specifications
              </h2>
              <div className="border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 sm:grid-cols-2 px-5 py-3.5 text-sm bg-white"
                  >
                    <span className="font-semibold text-[#17283B]">{spec.label}</span>
                    <span className="text-[#202A35]">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#101C2C] font-display font-bold text-lg">
                  <Info className="w-5 h-5 text-[#B83B08]" />
                  <h2>Usage &amp; Operational Notes</h2>
                </div>
                <p className="text-sm text-[#202A35] leading-relaxed">
                  {product.usageInfo}
                </p>
              </div>

              <div className="bg-[#17283B] text-white border border-[#25384E] p-6 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold text-lg">
                  <ShieldCheck className="w-5 h-5 text-[#F36B32]" />
                  <h2>Certifications &amp; Datasheets</h2>
                </div>
                <p className="text-sm text-[#C8D4E2] leading-relaxed">
                  {product.certificationsNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Enquiry Form */}
      <section
        id="product-enquiry"
        className="py-16 bg-[#F2F5F7] border-t border-[#D8E0E8]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">
              Request Quotation &amp; Datasheet for {product.name}
            </h2>
            <p className="text-sm sm:text-base text-[#526171]">
              Specify preferred capacities, estimated quantities, and site location
              to receive verified OEM details and pricing.
            </p>
          </div>
          <div className="bg-white border border-[#D8E0E8] p-6 sm:p-8">
            <EnquiryForm
              defaultProduct={product.name}
              sourcePage={`/products/${product.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Related Technical Guides */}
      {relatedGuides.length > 0 && (
        <section className="py-12 bg-[#F2F5F7] border-t border-[#D8E0E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#101C2C]">
              Technical Guides Featuring {product.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedGuides.map((g) => (
                <Link
                  key={g.id}
                  href={`/blog/${g.slug}`}
                  className="border border-[#D8E0E8] bg-white p-5 hover:border-[#B83B08] transition-colors space-y-2"
                >
                  <span className="text-xs font-semibold text-[#D93636]">
                    {g.categoryName}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#101C2C]">
                    {g.title}
                  </h3>
                  <p className="text-xs text-[#526171] line-clamp-2">{g.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Equipment */}
      {relatedProducts.length > 0 && (
        <section className="py-14 bg-white border-t border-[#D8E0E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#101C2C]">
              Other Fire Protection Equipment
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/products/${rel.slug}`}
                  className="border border-[#D8E0E8] p-5 hover:border-[#B83B08] transition-colors space-y-2 bg-[#F2F5F7]"
                >
                  <p className="font-mono text-xs text-[#D93636]">
                    {rel.fireClasses.join(" · ")}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#101C2C]">
                    {rel.name}
                  </h3>
                  <p className="text-sm text-[#526171] line-clamp-2">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicShell>
  );
}
