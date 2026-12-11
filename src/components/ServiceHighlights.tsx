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
    title: "Extinguisher supply",
    description: "CO2, ABC powder, foam and water-mist units.",
    icon: Flame,
  },
  {
    title: "Selection & sizing",
    description: "The right agent and capacity for each hazard.",
    icon: ClipboardCheck,
  },
  {
    title: "Bulk & contractor orders",
    description: "Quantities and quotes for procurement teams.",
    icon: Boxes,
  },
  {
    title: "Datasheets on request",
    description: "Model datasheets and batch documents with your quote.",
    icon: FileCheck2,
  },
  {
    title: "Standards guidance",
    description: "Advice based on IS 15683, IS 2190 and NBC 2016.",
    icon: PackageCheck,
  },
  {
    title: "Delhi NCR & pan-India",
    description: "Supplied from Uttam Nagar, New Delhi.",
    icon: MapPinned,
  },
];

export function ServiceHighlights({
  services = [],
  compact = false,
}: {
  services?: ServiceItem[];
  compact?: boolean;
}) {
  const items = [
    ...CORE_SERVICES.map((s) => ({ key: s.title, title: s.title, description: s.description, Icon: s.icon })),
    ...services
      .filter((service) => service.id !== "srv-equipment-guidance")
      .map((s) => ({ key: s.id, title: s.title, description: s.shortDescription, Icon: Wrench })),
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {items.map(({ key, title, description, Icon }) => (
        <article key={key} className="flex items-start gap-4 rounded-md bg-white p-6 sm:p-7">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#FFF1E8]">
            <Icon className="w-6 h-6 text-[#C2410C]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold leading-snug text-[#101C2C]">{title}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[#526171] line-clamp-3">{description}</p>
            {!compact && (
              <Link
                href={`/contact?product=${encodeURIComponent(title)}#quote-form`}
                className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#B83B08] hover:underline underline-offset-4"
              >
                Enquire<span className="sr-only"> about {title}</span>
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
