import type { Metadata } from "next";
import { listProjects } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FacilityGallery } from "@/components/FacilityGallery";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Projects & Facility Applications",
  description: "Explore fire equipment project work and applications across offices, warehouses, retail, industrial, and residential facilities.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects & Facility Applications | Perfect Fire Engineers",
    description: "Fire protection equipment applications across commercial, industrial, and residential facilities.",
    url: "/projects",
    images: ["/images/app-commercial-building.jpg"],
  },
};

export default async function ProjectsPage() {
  const projects = await listProjects(false);
  const hasProjects = projects.length > 0;
  return (
    <PublicShell>
      <JsonLd data={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />
      <section className="bg-[#101C2C] text-white py-12 sm:py-16 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumbs tone="dark" items={[{ label: "Home", href: "/" }, { label: "Projects" }]} />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">{hasProjects ? "Projects & Work Gallery" : "Fire Protection Across Facilities"}</h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl">
            {hasProjects ? "Explore published equipment supply and facility work." : "Equipment applications for offices, retail, warehouses, industrial plants, and residential buildings."}
          </p>
        </div>
      </section>
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacilityGallery projects={projects} />
        </div>
      </section>
    </PublicShell>
  );
}
