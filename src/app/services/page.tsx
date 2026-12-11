import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { SOLUTIONS, SOLUTION_GROUPS, type SolutionGroup } from "@/lib/solutions";
import { stagger } from "@/lib/reveal";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LifecycleLine, SolutionIcon } from "@/components/SolutionVisuals";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Fire Protection Services in Delhi NCR",
  description:
    "Design, installation and maintenance of fire hydrants, sprinklers, fire alarms, pumps, gas suppression and extinguishers, plus fire audits, NOC support, AMC and training.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Fire Protection Services in Delhi NCR | Perfect Fire Engineers",
    description:
      "Hydrants, sprinklers, fire alarms, suppression systems, extinguishers, fire NOC support, AMC and training.",
    url: "/services",
    images: ["/images/hero-fire-protection.jpg"],
  },
};

const GROUP_ORDER: SolutionGroup[] = ["water", "detection", "special", "care"];

export default function ServicesPage() {
  return (
    <PublicShell>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />

      <section className="bg-[#101C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <Breadcrumbs tone="dark" items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
          <h1 className="mt-6 max-w-3xl font-display text-4xl sm:text-6xl font-bold leading-[1.04]">
            Every fire system your building needs
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[#C8D4E2]">
            Design, installation, testing and maintenance, with the paperwork for your fire NOC.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {GROUP_ORDER.map((group) => (
            <div key={group} className="grid lg:grid-cols-12 gap-6 lg:gap-10">
              <h2 data-reveal className="lg:col-span-3 font-display text-2xl font-bold text-[#101C2C] lg:pt-6">{SOLUTION_GROUPS[group]}</h2>
              <div className="lg:col-span-9 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {SOLUTIONS.filter((s) => s.group === group).map((s, i) => (
                  <Link
                    key={s.slug}
                    data-reveal
                    style={stagger(i + 1)}
                    href={`/services/${s.slug}`}
                    className="group flex flex-col rounded-md border border-[#E2E8F0] bg-white p-6 hover:border-[#101C2C] transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#FFF1E8]">
                        <SolutionIcon name={s.icon} className="h-6 w-6 text-[#C2410C]" />
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-[#8193A6] transition-all group-hover:text-[#C2410C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#101C2C]">{s.name}</h3>
                    <p className="mt-1.5 text-[0.95rem] text-[#526171]">{s.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#101C2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 data-reveal className="mb-12 max-w-2xl font-display text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-white">
            How an installation project runs
          </h2>
          <LifecycleLine />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">Not sure what your building needs?</h2>
            <p className="mt-2 text-[#526171]">Share a few details and we will suggest the right systems.</p>
          </div>
          <Link
            href="/contact#quote-form"
            className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
          >
            Request a site visit
          </Link>
        </div>
      </section>
    </PublicShell>
  );
}
