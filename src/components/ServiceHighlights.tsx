import Link from "next/link";
import {
  Boxes,
  ClipboardCheck,
  FileCheck2,
  Flame,
  MapPinned,
  PackageCheck,
  Wrench,
} from "lucide-react";
import type { ServiceItem } from "@/lib/types";

const CORE_SERVICES = [
  {
    title: "Fire Extinguisher Supply",
    description: "CO2, ABC Dry Powder, Mechanical Foam, and Water-Mist equipment for varied fire hazards.",
    icon: Flame,
  },
  {
    title: "Equipment Selection & Sizing",
    description: "Match extinguisher type and capacity to your facility hazards, layout, and applicable standards.",
    icon: ClipboardCheck,
  },
  {
    title: "Bulk B2B & Contractor Supply",
    description: "Coordinated quantities and quotations for contractors, facility teams, and procurement departments.",
    icon: Boxes,
  },
  {
    title: "OEM Datasheet Coordination",
    description: "Request model-specific technical datasheets and available batch documentation with your quotation.",
    icon: FileCheck2,
  },
  {
    title: "Standards & Compliance Guidance",
    description: "Equipment guidance referencing IS 15683:2018, IS 2190:2024, and NBC 2016 Part 4.",
    icon: PackageCheck,
  },
  {
    title: "Delhi NCR & Pan-India Supply",
    description: "Responsive B2B supply coordination from Uttam Nagar to Delhi NCR and locations across India.",
    icon: MapPinned,
  },
];

export function ServiceHighlights({ services = [] }: { services?: ServiceItem[] }) {
  const additionalServices = services.filter(
    (service) => service.id !== "srv-equipment-guidance"
  );

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {CORE_SERVICES.map((service) => (
        <article
          key={service.title}
          className="border border-[#D8E0E8] bg-white p-4 sm:p-6 flex flex-col"
        >
          <service.icon className="w-6 h-6 text-[#B83B08]" aria-hidden="true" />
          <h3 className="mt-4 font-display text-base sm:text-xl font-bold text-[#101C2C] leading-snug">
            {service.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526171] line-clamp-4 sm:line-clamp-3">
            {service.description}
          </p>
          <Link
            href={`/contact?product=${encodeURIComponent(service.title)}#quote-form`}
            className="mt-auto inline-flex min-h-[44px] items-center pt-3 text-xs sm:text-sm font-semibold text-[#B83B08] hover:underline"
          >
            Enquire now <span className="sr-only"> about {service.title}</span>
          </Link>
        </article>
      ))}
      {additionalServices.map((service) => (
        <article
          key={service.id}
          className="border border-[#D8E0E8] bg-white p-4 sm:p-6 flex flex-col"
        >
          <Wrench className="w-6 h-6 text-[#B83B08]" aria-hidden="true" />
          <h3 className="mt-4 font-display text-base sm:text-xl font-bold text-[#101C2C] leading-snug">
            {service.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#526171]">
            {service.shortDescription}
          </p>
          <Link
            href={`/contact?product=${encodeURIComponent(service.title)}#quote-form`}
            className="mt-auto inline-flex min-h-[44px] items-center pt-3 text-xs sm:text-sm font-semibold text-[#B83B08] hover:underline"
          >
            Enquire now <span className="sr-only"> about {service.title}</span>
          </Link>
        </article>
      ))}
    </div>
  );
}
