import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import type { Product, ServiceItem, SiteSettings } from "@/lib/types";

interface SiteFooterProps {
  settings: SiteSettings;
  products: Product[];
  services: ServiceItem[];
}

export function SiteFooter({ settings, products, services }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const hasAddress = Boolean(settings.addressLine.trim());
  const hasPhone = Boolean(settings.phone.trim());
  const hasEmail = Boolean(settings.email.trim());
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const footerLinkClass =
    "inline-flex min-h-[44px] items-center hover:text-white transition-colors";

  return (
    <footer className="bg-[#101C2C] text-[#C8D4E2] border-t border-[#25384E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-8">
          {/* Brand & overview */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex min-h-[44px] items-center">
              <BrandMark variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-[#9FB0C3] max-w-sm">
              {settings.aboutSummary}
            </p>
            <div className="pt-2">
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 text-xs font-mono tracking-wide text-[#F36B32] hover:text-white transition-colors"
              >
                <span>BIS IS 15683 · IS 2190 · NBC PART 4 REFERENCE</span>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className={footerLinkClass}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={footerLinkClass}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className={footerLinkClass}>
                  Products
                </Link>
              </li>
              <li>
                <Link href="/services" className={footerLinkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className={footerLinkClass}>
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/certifications" className={footerLinkClass}>
                  Standards &amp; Approvals
                </Link>
              </li>
              <li>
                <Link href="/blog" className={footerLinkClass}>
                  Insights &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories & Services */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h2 className="font-display text-sm font-semibold text-white">
                Equipment Categories
              </h2>
              <ul className="space-y-2 text-sm">
                {products.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.slug}`}
                      className={footerLinkClass}
                    >
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {services.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#25384E]">
                <h3 className="font-display text-xs font-semibold text-[#9FB0C3]">
                  Confirmed Services
                </h3>
                <ul className="space-y-1.5 text-sm">
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link
                        href="/services"
                        className={footerLinkClass}
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Contact & Enquiries */}
          <div className="col-span-2 lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Enquiries &amp; Contact
            </h2>
            <div className="space-y-2.5 text-sm text-[#9FB0C3]">
              {hasAddress ? (
                <p>
                  {settings.addressLine}
                  {settings.city ? `, ${settings.city}` : ""}
                  {settings.state ? `, ${settings.state}` : ""}
                  {settings.postalCode ? ` – ${settings.postalCode}` : ""}, India
                </p>
              ) : (
                <p>New Delhi, Delhi, India</p>
              )}

              {hasPhone && (
                <p>
                  <span className="text-white font-medium">Phone:</span>{" "}
                  <a href={`tel:${settings.phone}`} className="hover:text-white">
                    {settings.phone}
                  </a>
                </p>
              )}

              {hasEmail && (
                <p>
                  <span className="text-white font-medium">Email:</span>{" "}
                  <a href={`mailto:${settings.email}`} className="hover:text-white">
                    {settings.email}
                  </a>
                </p>
              )}

              {whatsappNumber && (
                <p>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center font-medium text-white hover:text-[#FFB11A]"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              )}

              {settings.businessHours && (
                <p>
                  <span className="text-white font-medium">Hours:</span>{" "}
                  {settings.businessHours}
                </p>
              )}
            </div>

            <div className="pt-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
              >
                Submit Equipment Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#25384E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8FA2B7]">
          <p>
            © {year} {settings.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className={footerLinkClass}>
              Privacy Policy
            </Link>
            <Link href="/contact" className={footerLinkClass}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
