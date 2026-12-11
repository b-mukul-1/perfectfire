import type { Metadata } from "next";
import Link from "next/link";
import { listCertifications } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ShieldCheck, FileText } from "lucide-react";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Certifications & Fire Safety Standards",
  description:
    "Reference guide to Indian fire protection standards (IS 15683:2018, IS 2190:2024, NBC 2016 Part 4, Delhi Fire Service Rules) and verified documentation.",
  alternates: { canonical: "/certifications" },
  openGraph: {
    title: "Certifications & Fire Safety Standards | Perfect Fire Engineers",
    description:
      "Reference guide to IS 15683:2018, IS 2190:2024, NBC 2016 Part 4, and Delhi Fire Service Rules.",
    url: "/certifications",
    images: ["/images/blog-nbc-commercial-photo.jpg"],
  },
};

export default async function CertificationsPage() {
  const all = await listCertifications(false);
  const standards = all.filter((c) => c.isStandardReference);
  const companyDocs = all.filter((c) => !c.isStandardReference);
  const shortScopes: Record<string, string> = {
    "IS 15683:2018": "Design, construction, performance, and testing for portable fire extinguishers.",
    "IS 2190:2024": "Hazard-based extinguisher selection, installation, inspection, and maintenance.",
    "NBC 2016 Part 4": "Building occupancy, egress, and fire and life safety provisions.",
    "DFS Rules 2010 / UBBL": "Delhi fire safety guidelines, building scrutiny, and certification framework.",
  };

  return (
    <PublicShell>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Certifications & Standards", path: "/certifications" },
        ])}
      />

      <section className="bg-[#101C2C] text-white py-14 sm:py-18 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Certifications & Standards" },
            ]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">
            Certifications &amp; Regulatory Standards
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            Authoritative Indian fire safety standards governing portable
            extinguisher design, selection, installation, and building compliance.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Technical Standards Grid */}
          <div className="space-y-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">
                Applicable Indian Standards &amp; Codes
              </h2>
              <p className="text-sm sm:text-base text-[#526171]">
                Technical reference frameworks used across commercial, industrial,
                and institutional fire protection in India.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {standards.map((item) => (
                <div
                  key={item.id}
                  className="border border-[#D8E0E8] bg-[#F2F5F7] p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#D93636] bg-white px-2.5 py-1 border border-[#D8E0E8]">
                      {item.standardCode}
                    </span>
                    <ShieldCheck className="w-5 h-5 text-[#17283B]" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#101C2C]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#202A35] leading-relaxed">
                    {shortScopes[item.standardCode] || item.scope}
                  </p>
                  <p className="text-xs font-medium text-[#526171] pt-2 border-t border-[#D8E0E8]">
                    Issuing Authority: {item.issuingBody}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Company Authorizations & OEM Approvals */}
          <div className="space-y-6 pt-8 border-t border-[#D8E0E8]">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">
                Company Authorizations &amp; Product Approvals
              </h2>
              <p className="text-sm sm:text-base text-[#526171]">
                Manufacturer authorization letters, BIS/ISI license references, and
                company compliance certificates are published only upon owner upload
                and verification.
              </p>
            </div>

            {companyDocs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {companyDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="border border-[#D8E0E8] bg-white p-6 space-y-3"
                  >
                    <p className="font-mono text-xs text-[#B83B08]">
                      {doc.standardCode}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#101C2C]">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-[#202A35]">{doc.scope}</p>
                    <p className="text-xs text-[#526171]">
                      Issued by: {doc.issuingBody}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#17283B] text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F36B32]">
                    <FileText className="w-4 h-4" />
                    <span>DOCUMENTATION PROVIDED ON ENQUIRY</span>
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    Batch-Specific BIS / ISI &amp; OEM Documentation
                  </h3>
                  <p className="text-sm text-[#C8D4E2] leading-relaxed">
                    When requesting a quotation, ask for the relevant OEM technical
                    datasheet and BIS IS 15683 / PESO approval copies for the exact
                    equipment batch you are procuring.
                  </p>
                </div>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors shrink-0"
                >
                  Request Documentation
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
