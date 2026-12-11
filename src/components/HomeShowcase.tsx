"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ShieldAlert, Flame, Check } from "lucide-react";
import type { Product } from "@/lib/types";

function handleTabKeyDown(
  event: React.KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  onSelect: (index: number) => void
) {
  let nextIndex: number | null = null;
  if (event.key === "ArrowRight") nextIndex = (index + 1) % count;
  if (event.key === "ArrowLeft") nextIndex = (index - 1 + count) % count;
  if (event.key === "Home") nextIndex = 0;
  if (event.key === "End") nextIndex = count - 1;
  if (nextIndex === null) return;

  event.preventDefault();
  onSelect(nextIndex);
  const tablist = event.currentTarget.closest('[role="tablist"]');
  tablist?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
}

export function ProductCategoryExplorer({ products }: { products: Product[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = products[activeIndex] || products[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#D8E0E8] bg-white">
      {/* Left: Category index list */}
      <div
        role="tablist"
        aria-label="Fire protection equipment categories"
        className="flex overflow-x-auto lg:block lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#D8E0E8] divide-x lg:divide-x-0 lg:divide-y divide-[#D8E0E8]"
      >
        {products.map((product, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={product.id}
              id={`product-category-tab-${idx}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls="product-category-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(event) =>
                handleTabKeyDown(event, idx, products.length, setActiveIndex)
              }
              className={`w-[82vw] sm:w-[340px] lg:w-full shrink-0 text-left px-5 py-4 lg:px-6 lg:py-5 transition-colors relative ${
                isSelected
                  ? "bg-[#101C2C] text-white"
                  : "bg-white text-[#202A35] hover:bg-[#F2F5F7]"
              }`}
            >
              {isSelected && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#C2410C]" />
              )}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3
                    className={`font-display text-lg font-bold leading-snug ${
                      isSelected ? "text-white" : "text-[#101C2C]"
                    }`}
                  >
                    {product.name}
                  </h3>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {product.fireClasses.map((fc) => (
                  <span
                    key={fc}
                    className={`font-mono text-[11px] px-2 py-0.5 rounded-xs border ${
                      isSelected
                        ? "border-[#2B4159] bg-[#17283B] text-[#E2E8F0]"
                        : "border-[#D8E0E8] bg-[#F2F5F7] text-[#17283B]"
                    }`}
                  >
                    {fc}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Active Product Specification Stage */}
      <div
        id="product-category-panel"
        role="tabpanel"
        aria-labelledby={`product-category-tab-${activeIndex}`}
        tabIndex={0}
        className="lg:col-span-7 bg-[#F2F5F7] p-5 sm:p-8 flex flex-col justify-between"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24 }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 relative aspect-[16/10] bg-white border border-[#D8E0E8] overflow-hidden">
                {active.primaryImage ? (
                  <Image
                    src={active.primaryImage}
                    alt={active.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm text-[#526171]">
                    Equipment Image Pending
                  </div>
                )}
              </div>
              <div className="sm:col-span-6 space-y-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D93636] font-medium">
                  <Flame className="w-3.5 h-3.5" />
                  <span>{active.fireClasses.join(" · ")}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#101C2C]">
                  {active.name}
                </h3>
                <p className="text-sm text-[#202A35] leading-relaxed">
                  {active.shortDescription}
                </p>
              </div>
            </div>

            {/* Key technical attributes table */}
            <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                <span className="font-semibold text-[#17283B]">Extinguishing Agent</span>
                <span className="sm:col-span-2 text-[#202A35]">
                  {active.extinguishingAgent}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                <span className="font-semibold text-[#17283B]">Standard Capacities</span>
                <span className="sm:col-span-2 text-[#202A35]">{active.capacity}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 text-sm">
                <span className="font-semibold text-[#17283B]">Standards Reference</span>
                <span className="sm:col-span-2 font-mono text-xs text-[#101C2C] flex items-center flex-wrap gap-2">
                  {active.applicableStandards.map((std) => (
                    <span
                      key={std}
                      className="px-2 py-0.5 bg-[#F2F5F7] border border-[#D8E0E8]"
                    >
                      {std}
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/products/${active.slug}`}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#101C2C] hover:bg-[#17283B] rounded-sm transition-colors"
              >
                View Details
              </Link>
              <Link
                href={`/contact?product=${encodeURIComponent(active.name)}#quote-form`}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const ENVIRONMENTS = [
  {
    id: "offices",
    label: "Offices",
    title: "Corporate Offices & IT Workspaces",
    image: "/images/app-commercial-office.jpg",
    hazards: "Workstation electronics, server racks, UPS enclosures, paper & furnishings.",
    considerations:
      "Typically pairs non-conductive CO2 extinguishers at electrical/server spaces with ABC Dry Powder or clean water-mist units along egress corridors.",
    standards: "IS 2190:2024 Group D Occupancy Guidance",
  },
  {
    id: "commercial",
    label: "Commercial Buildings",
    title: "Multi-Storey Commercial Complexes",
    image: "/images/app-commercial-building.jpg",
    hazards: "Shared lobbies, electrical shafts, basement parking, HVAC plant rooms.",
    considerations:
      "First-aid portable units complement building hydrant, sprinkler, and alarm systems required under NBC 2016 Part 4.",
    standards: "NBC 2016 Part 4 & Local Fire Authority Norms",
  },
  {
    id: "showrooms",
    label: "Shops & Showrooms",
    title: "Retail Stores, Boutiques & Showrooms",
    image: "/images/app-showroom-retail.jpg",
    hazards: "Display lighting loads, packaging stockrooms, textile or merchandise displays.",
    considerations:
      "Accessible, clearly signposted ABC and CO2 extinguishers mounted at compliant heights near exits and back-of-house storage.",
    standards: "IS 2190:2024 Mercantile Guidelines",
  },
  {
    id: "warehouses",
    label: "Warehouses",
    title: "Logistics Hubs & Storage Facilities",
    image: "/images/app-warehouse-industrial.jpg",
    hazards: "High-piled cartons, wooden pallets, material-handling battery charging bays.",
    considerations:
      "Higher-capacity ABC Dry Powder, Foam (for liquid storage), and wheeled trolley units sized to aisle travel distances.",
    standards: "IS 15683 / IS 16018 / IS 2190",
  },
  {
    id: "industrial",
    label: "Industrial Facilities",
    title: "Manufacturing Plants & Workshops",
    image: "/images/app-industrial-plant.jpg",
    hazards: "Machinery control panels, lubricants, flammable solvents, welding sparks.",
    considerations:
      "Hazard-zoned deployment combining CO2 for MCC panels, Foam for hydrocarbon zones, and heavy-duty Dry Powder stations.",
    standards: "IS 2190 Industrial Hazard Classification",
  },
  {
    id: "residential",
    label: "Residential Buildings",
    title: "Apartments & Housing Societies",
    image: "/images/app-residential-complex.jpg",
    hazards: "Meter rooms, lift machine rooms, basement parking, domestic kitchens.",
    considerations:
      "Clear placement in common risers, electrical meter boards, and parking basements so residents and guards can respond quickly.",
    standards: "NBC 2016 Group A & Society Safety Checks",
  },
];

export function ApplicationsSwitcher() {
  const [selectedId, setSelectedId] = useState(ENVIRONMENTS[0].id);
  const current = ENVIRONMENTS.find((e) => e.id === selectedId) || ENVIRONMENTS[0];

  return (
    <div className="space-y-8">
      {/* Environment selector bar */}
      <div
        role="tablist"
        aria-label="Facility Environments"
        className="flex flex-wrap gap-2 border-b border-[#25384E] pb-4"
      >
        {ENVIRONMENTS.map((env, idx) => {
          const active = env.id === selectedId;
          return (
            <button
              key={env.id}
              id={`environment-tab-${env.id}`}
              role="tab"
              aria-selected={active}
              aria-controls="environment-panel"
              tabIndex={active ? 0 : -1}
              type="button"
              onClick={() => setSelectedId(env.id)}
              onKeyDown={(event) =>
                handleTabKeyDown(event, idx, ENVIRONMENTS.length, (nextIndex) =>
                  setSelectedId(ENVIRONMENTS[nextIndex].id)
                )
              }
              className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-xs transition-colors ${
                active
                  ? "bg-[#C2410C] text-white"
                  : "bg-[#17283B] text-[#C8D4E2] hover:bg-[#21364F] hover:text-white"
              }`}
            >
              {env.label}
            </button>
          );
        })}
      </div>

      {/* Environment visual + details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          id="environment-panel"
          role="tabpanel"
          aria-labelledby={`environment-tab-${current.id}`}
          tabIndex={0}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-7 relative aspect-[16/9] overflow-hidden border border-[#25384E] bg-[#17283B]">
            <Image
              src={current.image}
              alt={current.title}
              fill
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs text-[#F36B32]">
              {current.standards}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {current.title}
            </h3>

            <div className="space-y-4 text-sm text-[#C8D4E2]">
              <div className="border-l-2 border-[#D93636] pl-4">
                <p className="font-semibold text-white mb-1">Typical Fire Hazards</p>
                <p>{current.hazards}</p>
              </div>
              <div className="border-l-2 border-[#F36B32] pl-4">
                <p className="font-semibold text-white mb-1">
                  Equipment Considerations
                </p>
                <p>{current.considerations}</p>
              </div>
            </div>

            <div className="pt-2 flex items-start gap-2.5 text-xs text-[#9FB0C3] bg-[#17283B] border border-[#25384E] p-3.5">
              <ShieldAlert className="w-4 h-4 text-[#F36B32] shrink-0 mt-0.5" />
              <span>
                Actual equipment selection and quantity depend on site-specific fire
                risks, floor layout, and applicable regulatory requirements.
              </span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function FaqAccordion({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D8E0E8] border-y border-[#D8E0E8]">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              id={`faq-question-${idx}`}
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full min-h-[44px] flex items-center justify-between gap-4 py-4 text-left font-display text-base sm:text-lg font-semibold text-[#101C2C] hover:text-[#B83B08] transition-colors"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#526171] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#B83B08]" : ""
                }`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-question-${idx}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-sm sm:text-base text-[#202A35] leading-relaxed max-w-[68ch]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function VerifiedPointsList({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <div className="divide-y divide-[#D8E0E8] border-t border-[#D8E0E8]">
      {items.map((pt) => (
        <div key={pt.title} className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6">
          <div className="md:col-span-5 flex items-start gap-3">
            <span className="mt-1 w-5 h-5 rounded-xs bg-[#101C2C] text-[#F36B32] inline-flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-[#101C2C]">
              {pt.title}
            </h3>
          </div>
          <p className="md:col-span-7 text-sm sm:text-base text-[#202A35] leading-relaxed">
            {pt.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
