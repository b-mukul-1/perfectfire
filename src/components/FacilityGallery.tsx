import Image from "next/image";
import type { ProjectItem } from "@/lib/types";

const FACILITIES = [
  {
    title: "Offices",
    subtitle: "IT & corporate workspaces",
    image: "/images/app-commercial-office.jpg",
    alt: "Corporate office workspace for commercial fire protection planning",
  },
  {
    title: "Commercial Towers",
    subtitle: "Multi-storey premises",
    image: "/images/app-commercial-building.jpg",
    alt: "Multi-storey commercial building for fire equipment planning",
  },
  {
    title: "Retail Showrooms",
    subtitle: "Shops & customer areas",
    image: "/images/app-showroom-retail.jpg",
    alt: "Retail showroom for fire extinguisher and safety equipment planning",
  },
  {
    title: "Warehouses",
    subtitle: "Storage & logistics",
    image: "/images/app-warehouse-industrial.jpg",
    alt: "Warehouse storage aisles for industrial fire protection planning",
  },
  {
    title: "Industrial Plants",
    subtitle: "Manufacturing & workshops",
    image: "/images/app-industrial-plant.jpg",
    alt: "Industrial production facility for fire suppression equipment planning",
  },
  {
    title: "Residential",
    subtitle: "Apartments & societies",
    image: "/images/app-residential-complex.jpg",
    alt: "Residential apartment complex for common-area fire safety planning",
  },
];

export function FacilityGallery({ projects = [] }: { projects?: ProjectItem[] }) {
  const hasProjects = projects.length > 0;
  const items = hasProjects
    ? projects.slice(0, 6).map((project) => ({
        id: project.id,
        title: project.title,
        subtitle: `${project.facilityType} · ${project.location}`,
        image: project.imageUrl || "/images/about-engineering.jpg",
        alt: project.title,
      }))
    : FACILITIES.map((facility) => ({ ...facility, id: facility.title }));

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
      {items.map((item, index) => (
        <figure
          key={item.id}
          className="group overflow-hidden border border-[#D8E0E8] bg-[#101C2C]"
        >
          <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              priority={index < 3 && hasProjects}
              sizes="(max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.025]"
            />
          </div>
          <figcaption className="p-3 sm:p-4 text-white">
            <h3 className="font-display text-sm sm:text-lg font-semibold leading-snug">
              {item.title}
            </h3>
            <p className="mt-1 text-[11px] sm:text-xs text-[#B8C7D9]">{item.subtitle}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
