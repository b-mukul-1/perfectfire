import type { Metadata } from "next";
import { getSiteSettings, listProducts, listProjects } from "@/lib/db";
import { buildFaqJsonLd, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { HOME_FAQS, HomePageContent } from "@/components/HomePageContent";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Perfect Fire Engineers | Fire Protection Equipment & Safety Solutions",
  description:
    "Fire extinguishers and suppression equipment for Delhi NCR and pan-India B2B supply. Request specifications and a quotation.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Perfect Fire Engineers | Fire Protection Equipment & Safety Solutions",
    description:
      "CO2, ABC Dry Powder, Foam, and Water-Mist equipment with hazard-matched guidance for commercial and industrial facilities.",
    url: "/",
    images: ["/images/hero-fire-protection.jpg"],
  },
};

export default async function HomePage() {
  const settings = await getSiteSettings();
  const products = await listProducts(false);
  const projects = await listProjects(false);

  return (
    <PublicShell>
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <JsonLd data={buildWebsiteJsonLd(settings)} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <HomePageContent
        settings={settings}
        products={products}
        projects={projects}
      />
    </PublicShell>
  );
}
