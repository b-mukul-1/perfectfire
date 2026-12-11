import type { Metadata } from "next";
import Link from "next/link";
import { listServices } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceHighlights } from "@/components/ServiceHighlights";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fire Equipment Supply & Technical Support",
  description: "Fire extinguisher supply, equipment selection, datasheet coordination, and B2B quotations across Delhi NCR and India.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Fire Equipment Supply & Technical Support | Perfect Fire Engineers",
    description: "Equipment selection, bulk supply, and technical support for commercial and industrial facilities.",
    url: "/services",
    images: ["/images/about-engineering.jpg"],
  },
};

export default async function ServicesPage() {
  const services = await listServices(false);
  return (
    <PublicShell>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="bg-[#101C2C] text-white py-12 sm:py-16 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs tone="dark" items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">Fire Equipment Supply &amp; Technical Support</h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl">From hazard-matched equipment selection to coordinated B2B supply and quotations.</p>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceHighlights services={services} />
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-[#101C2C] p-6 sm:p-8 text-white">
            <div>
              <h2 className="font-display text-2xl font-bold">Discuss Your Equipment Requirement</h2>
              <p className="mt-2 text-sm text-[#C8D4E2]">Share your facility type, equipment category, and estimated quantity.</p>
            </div>
            <Link href="/contact#quote-form" className="inline-flex min-h-[44px] items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm">Enquire now</Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
