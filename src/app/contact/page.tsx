import type { Metadata } from "next";
import { getSiteSettings, listProducts } from "@/lib/db";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MapPin, Phone, Mail, Clock, ShieldCheck, MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Submit an equipment enquiry or request a formal B2B quotation for CO2, ABC Dry Powder, Foam, or Water-Mist fire protection equipment.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact & Request a Quote | Perfect Fire Engineers",
    description:
      "Request OEM datasheets and B2B quotes for CO2, ABC Dry Powder, Foam, or Water-Mist fire protection equipment.",
    url: "/contact",
    images: ["/images/hero-fire-protection.jpg"],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  const settings = await getSiteSettings();
  const products = await listProducts(false);

  const hasAddress = Boolean(settings.addressLine.trim());
  const hasPhone = Boolean(settings.phone.trim());
  const hasEmail = Boolean(settings.email.trim());
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");

  return (
    <PublicShell>
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />

      <section className="bg-[#101C2C] text-white py-14 sm:py-18 border-b border-[#25384E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-3xl">
            Need the Right Fire Safety Equipment?
          </h1>
          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-2xl leading-relaxed">
            Let&apos;s discuss your requirements. Submit your facility details and
            equipment preferences to receive verified specifications and a formal
            quotation.
          </p>
        </div>
      </section>

      <section id="quote-form" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Contact details (strictly verified only) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Business Contact Details
                </h2>

                <div className="space-y-4 text-sm text-[#202A35]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#B83B08] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#101C2C]">Location</p>
                      {hasAddress ? (
                        <p>
                          {settings.addressLine}
                          {settings.city ? `, ${settings.city}` : ""}
                          {settings.state ? `, ${settings.state}` : ""}
                          {settings.postalCode ? ` – ${settings.postalCode}` : ""}, India
                        </p>
                      ) : (
                        <p className="text-[#526171]">Uttam Nagar, New Delhi, Delhi, India</p>
                      )}
                    </div>
                  </div>

                  {hasPhone && (
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#B83B08] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#101C2C]">Telephone</p>
                        <a
                          href={`tel:${settings.phone}`}
                          className="inline-block py-1 hover:text-[#B83B08]"
                        >
                          {settings.phone}
                        </a>
                      </div>
                    </div>
                  )}

                  {hasEmail && (
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#B83B08] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#101C2C]">Email</p>
                        <a
                          href={`mailto:${settings.email}`}
                          className="inline-block py-1 hover:text-[#B83B08]"
                        >
                          {settings.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {whatsappNumber && (
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-[#B83B08] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#101C2C]">WhatsApp</p>
                        <a
                          href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center font-semibold text-[#B83B08] hover:underline"
                        >
                          Start a quote conversation
                        </a>
                      </div>
                    </div>
                  )}

                  {settings.businessHours && (
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#B83B08] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#101C2C]">
                          Business Hours
                        </p>
                        <p>{settings.businessHours}</p>
                      </div>
                    </div>
                  )}

                  {settings.serviceAreas.length > 0 && (
                    <div className="pt-3 border-t border-[#D8E0E8]">
                      <p className="font-semibold text-[#101C2C] mb-2">
                        Confirmed Supply Areas
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {settings.serviceAreas.map((area) => (
                          <span
                            key={area}
                            className="text-xs px-2.5 py-1 bg-white border border-[#D8E0E8]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-[#17283B] text-white p-6 space-y-3">
                <div className="flex items-center gap-2 font-display font-bold">
                  <ShieldCheck className="w-5 h-5 text-[#F36B32]" />
                  <h3>Direct Quotation Guarantee</h3>
                </div>
                <p className="text-sm text-[#C8D4E2] leading-relaxed">
                  Every enquiry goes directly to our equipment team. Include your
                  facility type and quantity to help us prepare the right specifications
                  and quotation.
                </p>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7 bg-[#F2F5F7] border border-[#D8E0E8] p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-[#101C2C] mb-6">
                Request a Quotation
              </h2>
              <EnquiryForm
                defaultProduct={product || ""}
                sourcePage="/contact"
                productOptions={[
                  ...products.map((p) => p.name),
                  "Equipment Selection & Supply Guidance",
                  "Multiple Equipment Categories / Bulk Order",
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
