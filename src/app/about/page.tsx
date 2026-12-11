import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSiteSettings, listCertifications } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Check } from "lucide-react";

const PRINCIPLES = [
  { title: "Built to code", text: "Systems laid out to the Indian standards and NBC 2016 Part 4." },
  { title: "Honest advice", text: "We recommend what your building needs, not more." },
  { title: "Survey to AMC", text: "Design, installation, NOC support and upkeep in one place." },
];

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Perfect Fire Engineers designs, installs and maintains fire hydrants, sprinklers, alarms and suppression systems across Delhi NCR, with fire NOC support and AMC.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Perfect Fire Engineers",
    description:
      "Learn about Perfect Fire Engineers—our focus on standards-aligned fire protection equipment supply and hazard-matched guidance.",
    url: "/about",
    images: ["/images/about-engineering.jpg"],
  },
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const standards = (await listCertifications(false)).filter((c) => c.isStandardReference);

  return (
    <PublicShell>
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />

      {/* Page Header */}
      <section className="bg-[#101C2C] text-white py-14 sm:py-20 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl leading-tight">
            Fire protection, done properly.
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            We design, install and maintain fire protection systems for homes, offices, factories and public buildings across Delhi NCR, and supply equipment across India.
          </p>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#101C2C]">
            <Image
              src="/images/about-engineering.jpg"
              alt="Fire safety engineers checking an industrial valve and pressure manifold"
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#101C2C]">
              One contractor for the whole building
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#526171]">
              Hydrants, sprinklers, alarms, pumps, suppression and extinguishers, planned together so they work together. Then we help with the fire NOC and keep everything maintained.
            </p>
            <ul className="mt-8 space-y-5">
              {PRINCIPLES.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-[#C2410C]" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#101C2C]">{item.title}</h3>
                    <p className="mt-1 text-[#526171]">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            {standards.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {standards.map((std) => (
                  <Link
                    key={std.id}
                    href="/certifications"
                    className="rounded-sm border border-[#D8E0E8] px-3 py-1.5 text-sm font-medium text-[#101C2C] hover:border-[#101C2C]"
                  >
                    {std.standardCode}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#17283B] text-white border-t border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Need equipment for your site?
            </h2>
            <p className="text-sm sm:text-base text-[#C8D4E2]">
              Tell us about your site and we will send a quotation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="px-6 py-3 text-sm font-semibold text-white border border-[#465E78] hover:border-white rounded-sm transition-colors"
            >
              Explore Products
            </Link>
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
