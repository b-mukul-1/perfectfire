import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, getSiteUrl } from "@/lib/seo";
import { SOLUTIONS, getSolution } from "@/lib/solutions";
import { stagger } from "@/lib/reveal";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/HomeShowcase";
import { LifecycleLine, SolutionIcon } from "@/components/SolutionVisuals";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTIONS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  const title = `${solution.name} in Delhi NCR`;
  const description = `${solution.summary} ${solution.intro}`.slice(0, 158);
  return {
    title,
    description,
    alternates: { canonical: `/services/${solution.slug}` },
    openGraph: {
      title: `${title} | Perfect Fire Engineers`,
      description,
      url: `/services/${solution.slug}`,
      images: [solution.image || "/images/hero-fire-protection.jpg"],
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const settings = await getSiteSettings();
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hello Perfect Fire Engineers, I would like a quote for ${solution.name.toLowerCase()}.`
  )}`;
  const quoteHref = `/contact?product=${encodeURIComponent(solution.name)}#quote-form`;
  const related = SOLUTIONS.filter((s) => s.slug !== solution.slug && s.group === solution.group)
    .concat(SOLUTIONS.filter((s) => s.group !== solution.group))
    .slice(0, 3);
  const isProject = solution.group !== "care";

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.name,
    description: solution.intro,
    serviceType: solution.name,
    areaServed: settings.serviceAreas.map((area) => ({ "@type": "Place", name: area })),
    provider: { "@type": "LocalBusiness", name: settings.companyName, telephone: settings.phone, url: getSiteUrl() },
    url: `${getSiteUrl()}/services/${solution.slug}`,
  };

  return (
    <PublicShell>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={buildFaqJsonLd(solution.faqs)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: solution.name, path: `/services/${solution.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="bg-[#101C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <Breadcrumbs
              tone="dark"
              items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: solution.name }]}
            />
            <span className="mt-8 inline-flex h-12 w-12 items-center justify-center rounded-md bg-white/10">
              <SolutionIcon name={solution.icon} className="h-6 w-6 text-[#FB923C]" />
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-[3.4rem] font-bold leading-[1.04]">{solution.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#C8D4E2]">{solution.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={quoteHref}
                className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
              >
                Request a quote
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-7 text-base font-semibold text-white border border-white/40 hover:border-white rounded-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#17283B]">
            {solution.image ? (
              <Image
                src={solution.image}
                alt={solution.imageAlt || solution.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#17283B] to-[#0B1522]">
                <SolutionIcon name={solution.icon} className="h-32 w-32 text-[#FB923C]/80" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Includes */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <h2 data-reveal className="lg:col-span-4 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#101C2C]">What we cover</h2>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-8 gap-y-1">
            {solution.includes.map((item, i) => (
              <li key={item} data-reveal style={stagger(i, 0.06)} className="flex items-start gap-3 border-b border-[#E2E8F0] py-4 text-[#101C2C]">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C2410C]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Where + standards */}
      <section className="py-16 sm:py-20 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 lg:gap-16">
          <div data-reveal>
            <h2 className="font-display text-2xl font-bold text-[#101C2C]">Where it is used</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {solution.usedIn.map((place) => (
                <li key={place} className="rounded-full border border-[#D8E0E8] bg-white px-4 py-2 text-sm font-medium text-[#101C2C]">
                  {place}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-[#101C2C]">Codes we work to</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {solution.standards.map((code) => (
                <li key={code} className="rounded-sm border border-[#101C2C] bg-white px-3 py-2 text-sm font-semibold text-[#101C2C]">
                  {code}
                </li>
              ))}
            </ul>
            {solution.catalogueHref && (
              <Link href={solution.catalogueHref} className="mt-6 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#B83B08] hover:underline underline-offset-4">
                Browse the extinguisher range
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {isProject && (
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">How the project runs</h2>
            <LifecycleLine tone="light" />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`py-16 sm:py-24 ${isProject ? "bg-[#F2F5F7]" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <h2 className="lg:col-span-4 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#101C2C]">Questions</h2>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={solution.faqs} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-[#101C2C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Planning {solution.name.toLowerCase()}?</h2>
            <p className="mt-2 text-[#C8D4E2]">Tell us about your building. We will visit and send a quotation.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={quoteHref}
              className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
            >
              Request a quote
            </Link>
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white border border-white/40 hover:border-white rounded-sm transition-colors"
            >
              Call {settings.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 font-display text-2xl font-bold text-[#101C2C]">Related services</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {related.map((s, i) => (
              <Link
                key={s.slug}
                data-reveal
                style={stagger(i)}
                href={`/services/${s.slug}`}
                className="group flex items-start gap-4 rounded-md border border-[#E2E8F0] p-5 hover:border-[#101C2C] transition-colors"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#FFF1E8]">
                  <SolutionIcon name={s.icon} className="h-5 w-5 text-[#C2410C]" />
                </span>
                <span>
                  <span className="block font-display font-bold text-[#101C2C]">{s.name}</span>
                  <span className="mt-1 block text-sm text-[#526171]">{s.summary}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
