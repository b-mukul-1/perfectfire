import Image from "next/image";
import Link from "next/link";
import type { Article, Product, ProjectItem, ServiceItem, SiteSettings } from "@/lib/types";
import { EnquiryForm } from "./EnquiryForm";
import { FacilityGallery } from "./FacilityGallery";
import { FaqAccordion, ProductCategoryExplorer } from "./HomeShowcase";
import { HeroReveal } from "./MotionPrimitives";
import { ServiceHighlights } from "./ServiceHighlights";
import { Check, MessageCircle, Phone } from "lucide-react";

const HOME_FAQS = [
  {
    question: "Which extinguisher suits electrical panels and server rooms?",
    answer: "CO2 extinguishers are non-conductive and leave no residue, making them a common choice for energized electrical equipment and server racks. Confirm the exact model rating before selection.",
  },
  {
    question: "How do ABC Dry Powder and Foam differ?",
    answer: "ABC Dry Powder covers Class A, B, and C fires but leaves residue. Mechanical Foam suits Class A and B risks and must not be used on live electrical equipment.",
  },
  {
    question: "Which Indian standards apply to fire extinguishers?",
    answer: "IS 15683:2018 covers design and performance, IS 2190:2024 covers selection and maintenance, and NBC 2016 Part 4 addresses building fire safety provisions.",
  },
  {
    question: "How do I request capacities, datasheets, and pricing?",
    answer: "Send your facility type, equipment category, and quantity through the quote form or WhatsApp. We will respond with available specifications and a requirement-specific quotation.",
  },
];

const STANDARDS = [
  { code: "IS 15683:2018", scope: "Portable extinguisher design and performance" },
  { code: "IS 2190:2024", scope: "Selection, installation, and maintenance" },
  { code: "NBC 2016 Part 4", scope: "Building fire and life safety provisions" },
  { code: "DFS Rules 2010", scope: "Delhi fire safety compliance framework" },
];

const ABOUT_POINTS = [
  "IS 15683:2018 & IS 2190:2024 aligned",
  "Hazard-matched equipment selection",
  "Direct B2B quotations",
];

interface HomePageContentProps {
  settings: SiteSettings;
  products: Product[];
  articles: Article[];
  projects: ProjectItem[];
  services: ServiceItem[];
}

export function HomePageContent({ settings, products, articles, projects, services }: HomePageContentProps) {
  const phoneHref = settings.phone.replace(/[^\d+]/g, "");
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");

  return (
    <>
      <section className="relative overflow-hidden bg-[#101C2C] text-white">
        <div className="absolute inset-0">
          <Image src="/images/hero-fire-protection.jpg" alt="Industrial fire protection piping manifold and brass sprinkler heads" fill priority sizes="100vw" className="object-cover object-center opacity-55" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C] via-[#101C2C]/90 to-[#101C2C]/40" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <HeroReveal>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.05] text-white">
                Protecting What Matters.<br />Engineering Fire Safety.
              </h1>
            </HeroReveal>
            <HeroReveal delay={0.05}>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#E2E8F0]">
                BIS-aligned fire extinguishers and suppression equipment for offices, warehouses, and industrial facilities across Delhi NCR and India.
              </p>
            </HeroReveal>
            <HeroReveal delay={0.1}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/products" className="inline-flex min-h-[44px] items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm">Explore Equipment</Link>
                <Link href="#quote" className="inline-flex min-h-[44px] items-center justify-center px-6 py-3 text-sm font-semibold text-white border border-[#5C728A] bg-[#17283B]/75 hover:border-white rounded-sm">Request a Quote</Link>
              </div>
            </HeroReveal>
          </div>
        </div>
        <div className="relative border-t border-[#25384E] bg-[#101C2C]/90">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 px-4 sm:px-6 lg:px-8">
            {["CO2", "ABC Dry Powder", "Mechanical Foam", "Water-Mist"].map((item) => (
              <p key={item} className="border-l-2 border-[#F36B32] px-3 py-4 text-xs sm:text-sm font-semibold">{item}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">Fire Protection Equipment</h2>
              <p className="mt-2 text-sm sm:text-base text-[#526171]">Compare agents, fire classes, capacities, and standards.</p>
            </div>
            <Link href="/products" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#B83B08] hover:underline">View all equipment</Link>
          </div>
          <ProductCategoryExplorer products={products} />
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-[#F2F5F7] border-y border-[#D8E0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
          <div className="relative aspect-[16/10] overflow-hidden border border-[#CBD5E1] bg-[#101C2C]">
            <Image src="/images/about-engineering.jpg" alt="Fire safety engineers inspecting plant room pressure gauges and valves" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C] leading-tight">Fire Safety Specified for Real Workplaces</h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#526171]">
              Perfect Fire Engineers supplies fire extinguishers and suppression equipment for commercial and industrial facilities. We match the extinguishing agent, capacity, and applicable Indian standards to each hazard. Every enquiry receives a clear, requirement-specific equipment quotation.
            </p>
            <ul className="mt-5 space-y-2">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-[#101C2C]">
                  <Check className="w-4 h-4 shrink-0 text-[#B83B08]" aria-hidden="true" />{point}
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-6 inline-flex min-h-[44px] items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#101C2C] hover:bg-[#17283B] rounded-sm">About us</Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">Equipment Supply &amp; Technical Support</h2>
            <p className="mt-2 text-sm sm:text-base text-[#526171]">Practical support from equipment selection through B2B quotation.</p>
          </div>
          <ServiceHighlights services={services} />
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">{projects.length > 0 ? "Latest Work" : "Fire Protection Across Facilities"}</h2>
            <p className="mt-2 text-sm sm:text-base text-[#526171]">
              {projects.length > 0 ? "Published equipment supply and project work." : "Equipment planning for the places where people work, store, manufacture, and live."}
            </p>
          </div>
          <FacilityGallery projects={projects} />
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-[#F2F5F7] border-y border-[#D8E0E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">Indian Fire Safety Standards</h2>
            <p className="mt-2 text-sm sm:text-base text-[#526171]">Technical references for equipment selection and building fire safety.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {STANDARDS.map((standard) => (
              <Link key={standard.code} href="/certifications" className="border border-[#D8E0E8] bg-white p-4 sm:p-5 hover:border-[#B83B08]">
                <h3 className="font-display text-sm sm:text-lg font-bold text-[#101C2C]">{standard.code}</h3>
                <p className="mt-2 text-[11px] sm:text-sm leading-relaxed text-[#526171]">{standard.scope}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Sectors supplied">
            <span className="mr-2 text-xs font-semibold text-[#101C2C]">Sectors we supply</span>
            {["Offices", "Warehouses", "Factories", "Retail", "Healthcare", "Residential"].map((sector) => (
              <span key={sector} className="px-3 py-1.5 text-xs bg-white border border-[#D8E0E8] text-[#202A35]">{sector}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-bold text-[#101C2C]">Areas We Serve</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#526171]">Based in Uttam Nagar, New Delhi. B2B supply across Delhi NCR and India.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {settings.serviceAreas.map((area) => (
                <span key={area} className="px-3 py-1.5 text-xs bg-[#F2F5F7] border border-[#D8E0E8] text-[#101C2C]">{area}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${phoneHref}`} className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#101C2C] hover:bg-[#17283B] rounded-sm">
                <Phone className="w-4 h-4" aria-hidden="true" />Call now
              </a>
              <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <h2 className="mb-4 font-display text-3xl font-bold text-[#101C2C]">Fire Equipment FAQs</h2>
            <FaqAccordion faqs={HOME_FAQS} />
          </div>
        </div>
      </section>


      <section className="py-12 sm:py-16 lg:py-20 bg-[#F2F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 sm:mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#101C2C]">Fire Safety Guides</h2>
            <Link href="/blog" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#B83B08] hover:underline">All guides</Link>
          </div>
          <div className="flex overflow-x-auto md:grid md:grid-cols-3 gap-4 sm:gap-6 pb-2 md:pb-0">
            {articles.slice(0, 3).map((article) => (
              <article key={article.id} className="min-w-[82vw] sm:min-w-[360px] md:min-w-0 border border-[#D8E0E8] bg-white">
                {article.featuredImage && (
                  <Link href={`/blog/${article.slug}`} className="block relative aspect-[16/9] overflow-hidden bg-[#101C2C]">
                    <Image src={article.featuredImage} alt={article.featuredImageAlt || article.title} fill sizes="(max-width: 768px) 82vw, 33vw" className="object-cover" />
                  </Link>
                )}
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#B83B08]">{article.categoryName}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#101C2C]">
                    <Link href={`/blog/${article.slug}`} className="hover:text-[#B83B08]">{article.title}</Link>
                  </h3>
                  <Link href={`/blog/${article.slug}`} className="inline-flex min-h-[44px] items-center pt-2 text-sm font-semibold text-[#B83B08] hover:underline">Read guide<span className="sr-only">: {article.title}</span></Link>
                </div>
              </article>
            ))}
          </div>

          <div id="quote" className="mt-12 sm:mt-16 grid lg:grid-cols-12 bg-[#101C2C] text-white scroll-mt-32">
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10">
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">Need the Right Fire Safety Equipment?</h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8D4E2]">Tell us your facility type, preferred equipment, and quantity for a requirement-specific B2B quotation.</p>
              <div className="mt-6 space-y-2 text-sm">
                <a href={`tel:${phoneHref}`} className="flex min-h-[44px] items-center gap-2 font-semibold text-white hover:text-[#FFB11A]">
                  <Phone className="w-4 h-4" aria-hidden="true" />{settings.phone}
                </a>
                <a href={`mailto:${settings.email}`} className="flex min-h-[44px] items-center gap-2 text-[#C8D4E2] hover:text-white">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />{settings.email}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 bg-[#F2F5F7] p-5 sm:p-8 text-[#202A35]">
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
        </div>
      </section>
    </>
  );
}

