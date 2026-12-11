"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, Mail, MessageCircle, MapPin, ChevronDown } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { Product, SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  settings,
  products,
}: {
  settings: SiteSettings;
  products: Product[];
}) {
  const pathname = usePathname();
  const phoneHref = settings.phone.replace(/[^\d+]/g, "");
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#101C2C]/95 backdrop-blur-md border-b border-[#25384E]">
      <div className="bg-[#0B1522] border-b border-[#25384E] text-xs text-[#CBD7E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[44px] flex items-center justify-between gap-3">
          <p className="hidden md:inline-flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#F36B32]" aria-hidden="true" />
            Serving Delhi NCR &amp; Pan-India B2B Supply
          </p>
          <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-2 sm:gap-5">
            {settings.phone && (
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-white hover:text-[#FFB11A]"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                {settings.phone}
              </a>
            )}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Request a quote on WhatsApp"
                className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            )}
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                aria-label={`Email ${settings.email}`}
                className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-white"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden lg:inline">{settings.email}</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px]">
          <Link href="/" className="shrink-0 rounded-sm">
            <BrandMark variant="dark" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              if (item.href === "/products") {
                return (
                  <div key={item.href} className="relative group">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative min-h-[44px] inline-flex items-center gap-1 py-2 text-[0.925rem] font-medium transition-colors ${
                        active ? "text-white" : "text-[#B8C7D9] hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      {active && <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#C2410C]" />}
                    </Link>
                    <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 border border-[#D8E0E8] bg-white p-2 shadow-xl invisible opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <p className="px-3 pb-2 pt-1 text-xs font-semibold text-[#526171]">Equipment categories</p>
                      {products.slice(0, 4).map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.slug}`}
                          className="flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#101C2C] hover:bg-[#F2F5F7] hover:text-[#B83B08]"
                        >
                          {product.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative min-h-[44px] inline-flex items-center py-2 text-[0.925rem] font-medium transition-colors ${
                    active ? "text-white" : "text-[#B8C7D9] hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#C2410C]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold tracking-wide text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
            >
              Request a Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2 text-[#D5E0EC] hover:text-white rounded-sm border border-[#25384E]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-[#17283B] border-b border-[#25384E]"
          >
            <nav
              aria-label="Mobile Navigation"
              className="px-4 py-5 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`min-h-[44px] flex items-center px-3 py-2.5 rounded-sm text-base font-medium transition-colors ${
                      active
                        ? "bg-[#101C2C] text-white border-l-2 border-[#F36B32]"
                        : "text-[#CBD7E4] hover:bg-[#101C2C]/60 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#25384E]">
                <Link
                  href="/contact#quote-form"
                  className="flex items-center justify-center min-h-[44px] w-full text-center px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
