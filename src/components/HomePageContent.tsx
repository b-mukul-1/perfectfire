import type React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product, ProjectItem, SiteSettings } from "@/lib/types";
import { EnquiryForm } from "./EnquiryForm";
import { FaqAccordion } from "./HomeShowcase";
import { IntroGate } from "./IntroGate";
import { ServiceHighlights } from "./ServiceHighlights";
import { FireClassBadges } from "./FireClassBadges";
import { Boxes, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";

export const HOME_FAQS = [
  {
    question: "Which extinguisher suits electrical panels and server rooms?",
    answer: "CO2. It is non-conductive and leaves no residue, so it is the usual choice for live electrical equipment and server racks.",
  },
  {
    question: "What is the difference between ABC powder and foam?",
    answer: "ABC powder covers Class A, B and C fires but leaves residue. Foam covers Class A and B and must never be used on live electrical equipment.",
  },
  {
    question: "Which Indian standards apply?",
    answer: "IS 15683:2018 for design and performance, IS 2190:2024 for selection and maintenance, and NBC 2016 Part 4 for building fire safety.",
  },
  {
    question: "How do I get a price?",
    answer: "Send your facility type, equipment and quantity through the form below or on WhatsApp. We reply with a quotation for your requirement.",
  },
];

const HERO_POINTS = [
  { icon: ShieldCheck, label: "IS 15683 & IS 2190 aligned" },
  { icon: Truck, label: "Delhi NCR & pan-India supply" },
  { icon: Boxes, label: "Bulk & contractor orders" },
];

const STEPS = [
  { title: "Share your requirement", text: "Facility type, equipment and quantity." },
  { title: "Get a recommendation", text: "The right agent and capacity for each hazard, with a quote." },
  { title: "Receive your equipment", text: "Supplied with available datasheets and documentation." },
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
    <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h2 className={`font-display text-3xl sm:text-[2.6rem] font-bold leading-[1.1] ${tone === "dark" ? "text-white" : "text-[#101C2C]"}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-3 text-base sm:text-lg ${tone === "dark" ? "text-[#B8C7D9]" : "text-[#526171]"}`}>{subtitle}</p>
        )}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#B83B08] hover:underline underline-offset-4">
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
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`;
  const facilityTiles =
    projects.length > 0
      ? projects.slice(0, 6).map((p) => ({ title: p.title, image: p.imageUrl || "/images/about-engineering.jpg" }))
      : FACILITIES;

  return (
    <>
      <IntroGate />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#101C2C] text-white">
        <div className="hero-settle absolute inset-0">
          <Image
            src="/images/hero-fire-protection.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C] via-[#101C2C]/85 to-[#101C2C]/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-24">
          <div className="max-w-2xl">
            <h1 className="hero-rise font-display text-[2.6rem] sm:text-6xl lg:text-7xl font-bold leading-[1.02]">
                Fire safety equipment, matched to the hazard.
            </h1>
            <p style={{ "--rise-delay": "0.12s" } as React.CSSProperties} className="hero-rise mt-6 max-w-xl text-lg text-[#D5DFEA]">
                Extinguishers and suppression equipment for offices, warehouses and factories across Delhi NCR and India.
            </p>
            <div style={{ "--rise-delay": "0.24s" } as React.CSSProperties} className="hero-rise mt-9 flex flex-wrap gap-3">
                <Link href="#quote" className="inline-flex min-h-[52px] items-center justify-center px-7 text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors">
                  Request a quote
                </Link>
                <a href={`tel:${phoneHref}`} className="inline-flex min-h-[52px] items-center justify-center gap-2 px-7 text-base font-semibold text-white border border-white/40 hover:border-white hover:bg-white/5 rounded-sm transition-colors">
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

      {/* Equipment */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Equipment we supply"
            subtitle="Each badge shows the fire classes an extinguisher is rated for."
            action={{ href: "/products", label: "View all equipment" }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {products.slice(0, 8).map((product) => (
              <Link
                key={product.id}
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

      {/* Services */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What we do" action={{ href: "/services", label: "All services" }} />
          <ServiceHighlights compact />
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-24 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How ordering works" />
          <ol className="grid md:grid-cols-3 gap-10 md:gap-8">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="font-display text-6xl font-bold leading-none text-[#C2410C]">{index + 1}</span>
                <h3 className="mt-5 font-display text-xl font-bold text-[#101C2C]">{step.title}</h3>
                <p className="mt-2 text-[#526171]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#101C2C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tone="dark"
            title={projects.length > 0 ? "Recent work" : "Where our equipment works"}
            action={projects.length > 0 ? { href: "/projects", label: "All projects" } : undefined}
          />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {facilityTiles.map((tile) => (
              <figure key={tile.title} className="group relative aspect-[4/3] overflow-hidden rounded-md">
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
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-[2.6rem] font-bold leading-[1.1] text-[#101C2C]">Common questions</h2>
            <p className="mt-4 text-[#526171]">
              Something else? <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#B83B08] hover:underline underline-offset-4">Ask us on WhatsApp</a>.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion faqs={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* Quote */}
      <section id="quote" className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-[2.6rem] font-bold leading-[1.1] text-[#101C2C]">Get a quote</h2>
            <p className="mt-4 text-lg text-[#526171]">Tell us what you need. We reply with a quotation for your requirement.</p>
            <ul className="mt-8 space-y-1 text-[#101C2C]">
              <li>
                <a href={`tel:${phoneHref}`} className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-[#B83B08]">
                  <Phone className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />{settings.phone}
                </a>
              </li>
              <li>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center gap-3 font-semibold hover:text-[#B83B08]">
                  <MessageCircle className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />Chat on WhatsApp
                </a>
              </li>
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`} className="flex min-h-[48px] items-center gap-3 hover:text-[#B83B08]">
                    <Mail className="w-5 h-5 text-[#C2410C]" aria-hidden="true" />{settings.email}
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
          <div className="lg:col-span-7 rounded-md border border-[#E2E8F0] bg-white p-5 sm:p-8 shadow-[0_1px_2px_rgba(16,28,44,0.06)]">
            <EnquiryForm
              sourcePage="/"
              productOptions={[
                ...products.map((product) => product.name),
                "Equipment Selection & Supply Guidance",
                "Multiple Categories / Bulk Requirement",
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
