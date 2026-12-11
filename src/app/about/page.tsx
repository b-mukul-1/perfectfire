import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSiteSettings, listCertifications } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Perfect Fire Engineers—our focus on standards-aligned fire protection equipment supply, transparent specifications, and hazard-matched guidance.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Perfect Fire Engineers",
    description:
      "Learn about Perfect Fire Engineers—our focus on standards-aligned fire protection equipment supply and hazard-matched guidance.",
    url: "/about",
    images: ["/images/about-engineering.jpg"],
  },
};

export default function AboutPage() {
  const settings = getSiteSettings();
  const standards = listCertifications(false).filter((c) => c.isStandardReference);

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
            Committed to Protecting What Matters.
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            {settings.aboutSummary}
          </p>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5 text-[#202A35]">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">
                Practical Fire Protection Starts With Accurate Specification
              </h2>
              <p className="leading-relaxed">
                Industrial plants, commercial offices, warehouses, and retail
                showrooms face distinct combustion hazards. Supplying fire
                extinguishers responsibly means matching the right extinguishing
                medium—whether Carbon Dioxide, ABC Dry Powder, Mechanical Foam, or
                Water-Mist—to the specific fuels and electrical risks inside each
                zone.
              </p>
              <p className="leading-relaxed text-[#526171]">
                Perfect Fire Engineers prioritizes clear specification over generic
                sales claims. Before confirming any order, our process verifies
                equipment capacities, cylinder construction, and applicable Indian
                Standards documentation so procurement teams and safety officers
                know exactly what is being delivered.
              </p>

              <div className="pt-4 border-t border-[#D8E0E8] space-y-3">
                <h3 className="font-display text-lg font-bold text-[#101C2C]">
                  Our Core Working Principles
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#C2410C] shrink-0" />
                    <span>
                      <strong>Verified Specifications Only:</strong> Equipment
                      capacities, pressure ratings, and test documentation are
                      shared strictly from confirmed OEM datasheets.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#C2410C] shrink-0" />
                    <span>
                      <strong>Hazard-Appropriate Guidance:</strong> Highlighting both
                      capabilities and limitations—such as why foam is unsafe on live
                      electrical panels and why CO2 leaves zero electronics residue.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 bg-[#C2410C] shrink-0" />
                    <span>
                      <strong>Direct B2B Quotation Workflow:</strong> Dedicated
                      requirement review rather than one-size-fits-all online pricing.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-[#D8E0E8] bg-[#101C2C]">
                <Image
                  src="/images/about-engineering.jpg"
                  alt="Fire safety engineers checking industrial valve and pressure manifold"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>

              <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-6 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#101C2C]">
                  Standards We Reference
                </h3>
                <div className="space-y-2">
                  {standards.map((std) => (
                    <div
                      key={std.id}
                      className="flex items-start justify-between gap-4 py-2 border-b border-[#D8E0E8] last:border-b-0 text-sm"
                    >
                      <span className="font-mono text-xs text-[#D93636] shrink-0 mt-0.5">
                        {std.standardCode}
                      </span>
                      <span className="text-[#202A35] text-right">{std.title}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/certifications"
                    className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#101C2C] hover:text-[#B83B08] underline underline-offset-4"
                  >
                    Read Standards &amp; Approvals Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-[#17283B] text-white border-t border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Need Equipment Guidance or a Formal Quote?
            </h2>
            <p className="text-sm sm:text-base text-[#C8D4E2]">
              Explore our fire extinguisher equipment lines or submit your site
              requirements for a tailored quotation.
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
