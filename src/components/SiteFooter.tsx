import React from "react";
import Link from "next/link";
import { BrandMark } from "./BrandMark";
import type { SiteSettings } from "@/lib/types";
import { SOLUTIONS } from "@/lib/solutions";

interface SiteFooterProps {
  settings: SiteSettings;
}

const COMPANY_LINKS = [
  { href: "/about", label: "About us" },
  { href: "/products", label: "Extinguishers" },
  { href: "/projects", label: "Projects" },
  { href: "/certifications", label: "Standards" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter({ settings }: SiteFooterProps) {
  const year = new Date().getFullYear();
  const phoneHref = settings.phone.replace(/[^\d+]/g, "");
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const linkClass = "inline-flex min-h-[36px] items-center hover:text-white transition-colors";
  const address = [settings.addressLine, settings.city, settings.postalCode].filter(Boolean).join(", ");

  return (
    <footer className="bg-[#0B1522] text-[#9FB0C3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex min-h-[44px] items-center" aria-label={`${settings.companyName} home`}>
              <BrandMark variant="dark" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Fire protection systems designed, installed and maintained across Delhi NCR, with equipment supply across India.
            </p>
          </div>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Company</h2>
            <ul className="mt-3 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Services</h2>
            <ul className="mt-3 text-sm">
              {SOLUTIONS.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {settings.phone && (
                <li><a href={`tel:${phoneHref}`} className={`${linkClass} font-semibold text-white`}>{settings.phone}</a></li>
              )}
              {settings.email && (
                <li><a href={`mailto:${settings.email}`} className={linkClass}>{settings.email}</a></li>
              )}
              {whatsappNumber && (
                <li>
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    WhatsApp
                  </a>
                </li>
              )}
              <li className="pt-2 leading-relaxed">{address || "New Delhi, India"}</li>
              {settings.businessHours && <li className="pt-1">{settings.businessHours}</li>}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#7D90A6]">
          <p>© {year} {settings.companyName}</p>
          <Link href="/privacy-policy" className={linkClass}>Privacy policy</Link>
        </div>
      </div>
    </footer>
  );
}
