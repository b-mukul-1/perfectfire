import type React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product, ProjectItem, SiteSettings } from "@/lib/types";
import { SOLUTIONS } from "@/lib/solutions";
import { stagger } from "@/lib/reveal";
import { EnquiryForm } from "./EnquiryForm";
import { FaqAccordion } from "./HomeShowcase";
import { IntroGate } from "./IntroGate";
import { HeroSlides, type HeroSlide } from "./HeroSlides";
import { FireClassBadges } from "./FireClassBadges";
import { CareServices, LifecycleLine, SystemsBento } from "./SolutionVisuals";
import { ClipboardCheck, HardHat, Mail, MapPin, MessageCircle, Phone, Wrench } from "lucide-react";

export const HOME_FAQS = [
  {
    question: "Do you handle the complete installation?",
    answer:
      "Yes. We survey the site, design the system, supply the equipment, install and test it, and hand it over. That covers hydrants, sprinklers, fire alarms, pumps and gas suppression.",
  },
  {
    question: "Does my building need a fire NOC?",
    answer:
      "It depends on the building's use, height and floor area. In Delhi, for example, residential and business buildings above 15 m need one, and schools, shops and institutions have lower limits. We check your building and help with the application.",
  },
  {
    question: "What does an AMC cover?",
    answer:
      "Scheduled inspection and testing of your fire systems, extinguisher refilling, breakdown support and service reports you can show during audits and NOC renewal.",
  },
  {
    question: "Which extinguisher suits electrical panels and server rooms?",
    answer:
      "CO2. It is non-conductive and leaves no residue. For whole rooms, a gas suppression system protects the equipment automatically.",
  },
  {
    question: "How do I get a quote?",
    answer:
      "Send your requirement through the form below or on WhatsApp. For installations we usually visit the site first, then send a quotation for your building.",
  },
];

const HERO_POINTS = [
  { icon: HardHat, label: "Turnkey installation" },
  { icon: ClipboardCheck, label: "Fire NOC support" },
  { icon: Wrench, label: "AMC for every system" },
];

const HERO_SLIDES: HeroSlide[] = [
  { image: "/images/hero-fire-protection.jpg", label: "Fire hydrant systems", href: "/services/fire-hydrant-system" },
  { image: "/images/app-warehouse-industrial.jpg", label: "Sprinkler systems", href: "/services/fire-sprinkler-system" },
  { image: "/images/blog-co2-vs-abc.jpg", label: "Gas suppression systems", href: "/services/gas-suppression-system" },
  { image: "/images/about-engineering.jpg", label: "Fire pumps & pump rooms", href: "/services/fire-pumps-and-pump-room" },
];

const FACILITIES = [
  { title: "Offices", image: "/images/app-commercial-office.jpg" },
  { title: "Commercial towers", image: "/images/app-commercial-building.jpg" },
  { title: "Server & electrical rooms", image: "/images/blog-co2-vs-abc.jpg" },
  { title: "Warehouses", image: "/images/app-warehouse-industrial.jpg" },
  { title: "Factories & plant rooms", image: "/images/about-engineering.jpg" },
  { title: "Stairwells & exits", image: "/images/blog-nbc-commercial-photo.jpg" },
];

function SectionHeading({
  title,
  subtitle,
  action,
  tone = "light",
}: {
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
  tone?: "light" | "dark";
}) {
  return (
    <div data-reveal className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h2 className={`font-display text-3xl sm:text-[2.75rem] font-bold leading-[1.08] ${tone === "dark" ? "text-white" : "text-[#101C2C]"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-4 text-base sm:text-lg ${tone === "dark" ? "text-[#B8C7D9]" : "text-[#526171]"}`}>{subtitle}</p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className={`inline-flex min-h-[44px] items-center text-sm font-semibold hover:underline underline-offset-4 ${
            tone === "dark" ? "text-[#FDBA74]" : "text-[#B83B08]"
          }`}
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}

interface HomePageContentProps {
  settings: SiteSettings;
  products: Product[];
  projects: ProjectItem[];
}

export function HomePageContent({ settings, products, projects }: HomePageContentProps) {
  const phoneHref = settings.phone.replace(/[^\d+]/g, "");
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like a quote for fire safety work.")}`;
  const facilityTiles =
    projects.length > 0
      ? projects.slice(0, 6).map((p) => ({ title: p.title, image: p.imageUrl || "/images/about-engineering.jpg" }))
      : FACILITIES;

  return (
    <>
      <IntroGate />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#101C2C] text-white">
        <HeroSlides slides={HERO_SLIDES} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C] via-[#101C2C]/85 to-[#101C2C]/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-24">
          <div className="max-w-3xl">
            <h1 className="hero-rise font-display text-[2.6rem] sm:text-6xl lg:text-[4.6rem] font-bold leading-[1.02]">
              Complete fire protection. Designed, installed, maintained.
            </h1>
            <p style={{ "--rise-delay": "0.12s" } as React.CSSProperties} className="hero-rise mt-6 max-w-xl text-lg text-[#D5DFEA]">
              Hydrants, sprinklers, fire alarms, suppression and extinguishers for buildings across Delhi NCR, from the first
              drawing to the fire NOC and every year after.
            </p>
            <div style={{ "--rise-delay": "0.24s" } as React.CSSProperties} className="hero-rise mt-9 flex flex-wrap gap-3">
              <Link
                href="#quote"
                className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
              >
                Request a quote
              </Link>
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-7 text-base font-semibold text-white border border-white/40 hover:border-white hover:bg-white/5 rounded-sm transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {settings.phone}
              </a>
            </div>
          </div>
          <ul style={{ "--rise-delay": "0.4s" } as React.CSSProperties} className="hero-rise mt-16 sm:mt-20 grid sm:grid-cols-3 gap-4 sm:gap-8 max-w-4xl">
            {HERO_POINTS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm sm:text-base font-medium text-[#E2E8F0]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                  <Icon className="w-5 h-5 text-[#FB923C]" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Systems */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Fire systems we design and install"
            subtitle="Everything a building needs to detect, fight and escape a fire."
            action={{ href: "/services", label: "All services" }}
          />
          <SystemsBento />
        </div>
      </section>

      {/* Project lifecycle */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#101C2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            title="From first survey to fire NOC"
            subtitle="One contractor for the whole job, so nothing falls between suppliers."
          />
          <LifecycleLine />
        </div>
      </section>

      {/* Compliance & care */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Stay compliant after handover" subtitle="Audits, maintenance and trained people keep a building safe year after year." />
          <CareServices />
        </div>
      </section>

      {/* Extinguishers */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Fire extinguishers"
            subtitle="Supply, refilling and testing. Each badge shows the fire classes a type is rated for."
            action={{ href: "/products", label: "View all extinguishers" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {products.slice(0, 4).map((product, i) => (
              <Link
                key={product.id}
                data-reveal
                style={stagger(i)}
                href={`/products/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-md border border-[#E2E8F0] bg-white hover:border-[#101C2C] transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F2F5F7]">
                  {product.primaryImage && (
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-5">
                  <h3 className="font-display text-lg font-bold leading-snug text-[#101C2C]">{product.name}</h3>
                  <div className="mt-auto">
                    <FireClassBadges fireClasses={product.fireClasses} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#101C2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            title={projects.length > 0 ? "Recent work" : "Buildings we protect"}
            action={projects.length > 0 ? { href: "/projects", label: "All projects" } : undefined}
          />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {facilityTiles.map((tile, i) => (
              <figure key={tile.title} data-reveal="scale" style={stagger(i, 0.07)} className="group relative aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/85 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 p-4 sm:p-5 font-display text-base sm:text-xl font-semibold text-white">
                  {tile.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div data-reveal className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-[#101C2C]">Common questions</h2>
            <p className="mt-4 text-[#526171]">
              Something else?{" "}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#B83B08] hover:underline underline-offset-4">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div data-reveal style={stagger(1, 0.15)} className="lg:col-span-8">
            <FaqAccordion faqs={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div data-reveal className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-[2.75rem] font-bold leading-[1.08] text-[#101C2C]">Get a quote</h2>
            <p className="mt-4 text-lg text-[#526171]">
              Tell us about your building and what you need. We reply with next steps and a quotation.
            </p>
            <ul className="mt-8 space-y-1 text-[#101C2C]">
              <li>
                <a href={`tel:${phoneHref}`} className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-[#B83B08]">
                  <Phone className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                  {settings.phone}
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-[#B83B08]">
                  <MessageCircle className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </li>
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="flex min-h-[48px] items-center gap-3 hover:text-[#B83B08]">
                    <Mail className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />
                    {settings.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3 py-3 text-[#526171]">
                <MapPin className="mt-0.5 w-5 h-5 shrink-0 text-[#C2410C]" aria-hidden="true" />
                <span>
                  {settings.addressLine}, {settings.city}
                  {settings.serviceAreas.length > 0 && (
                    <span className="mt-1 block text-sm">Serving {settings.serviceAreas.join(", ")}</span>
                  )}
                </span>
              </li>
            </ul>
          </div>
          <div data-reveal style={stagger(1, 0.15)} className="lg:col-span-7 rounded-md border border-[#E2E8F0] bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(16,28,44,0.06)]">
            <EnquiryForm sourcePage="/" productOptions={quoteOptions(products)} />
          </div>
        </div>
      </section>
    </>
  );
}

/** Options for the "Product or service required" field. */
export function quoteOptions(products: Product[]) {
  return [
    "Complete fire protection project",
    ...SOLUTIONS.map((s) => s.name),
    ...products.map((p) => p.name),
    "Something else",
  ];
}
