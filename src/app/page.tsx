import type { Metadata } from "next";
import {
  getSiteSettings,
  listArticles,
  listProducts,
  listProjects,
  listServices,
} from "@/lib/db";
import { buildFaqJsonLd, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { HomePageContent } from "@/components/HomePageContent";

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

const HOME_FAQS = [
  {
    question: "Which extinguisher suits electrical panels and server rooms?",
    answer:
      "CO2 extinguishers are non-conductive and leave no residue, making them a common choice for energized electrical equipment and server racks. Confirm the exact model rating before selection.",
  },
  {
    question: "How do ABC Dry Powder and Foam differ?",
    answer:
      "ABC Dry Powder covers Class A, B, and C fires but leaves residue. Mechanical Foam suits Class A and B risks and must not be used on live electrical equipment.",
  },
  {
    question: "Which Indian standards apply to fire extinguishers?",
    answer:
      "IS 15683:2018 covers design and performance, IS 2190:2024 covers selection and maintenance, and NBC 2016 Part 4 addresses building fire safety provisions.",
  },
  {
    question: "How do I request capacities, datasheets, and pricing?",
    answer:
      "Send your facility type, equipment category, and quantity through the quote form or WhatsApp. We will respond with available specifications and a requirement-specific quotation.",
  },
];

export default function HomePage() {
  const settings = getSiteSettings();
  const products = listProducts(false);
  const articles = listArticles({ includeDrafts: false, limit: 3 });
  const projects = listProjects(false);
  const services = listServices(false);

  return (
    <PublicShell>
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <JsonLd data={buildWebsiteJsonLd(settings)} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <HomePageContent
        settings={settings}
        products={products}
        articles={articles}
        projects={projects}
        services={services}
      />
    </PublicShell>
  );
}
