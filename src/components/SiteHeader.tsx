"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { BrandMark } from "./BrandMark";
import type { Product, SiteSettings } from "@/lib/types";

const NAV_LINKS = [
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    `relative min-h-[44px] inline-flex items-center gap-1 py-2 text-[0.95rem] font-medium transition-colors ${
      active ? "text-white" : "text-[#B8C7D9] hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#101C2C]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-[72px]">
          <Link href="/" className="shrink-0 rounded-sm" aria-label={`${settings.companyName} home`}>
            <BrandMark variant="dark" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              const underline = active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F36B32]" />;
              if (item.href === "/products" && products.length > 0) {
                return (
                  <div key={item.href} className="relative group">
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      {underline}
                    </Link>
                    <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2 invisible opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="rounded-md border border-[#E2E8F0] bg-white p-1.5 shadow-xl">
                        {products.slice(0, 6).map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            className="flex min-h-[44px] items-center rounded px-3 py-2 text-sm font-medium text-[#101C2C] hover:bg-[#F2F5F7] hover:text-[#B83B08]"
                          >
                            {product.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                  {item.label}
                  {underline}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-4">
            {settings.phone && (
              <a
                href={`tel:${phoneHref}`}
                aria-label={`Call ${settings.phone}`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 text-sm font-semibold text-white hover:text-[#FDBA74]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="hidden xl:inline">{settings.phone}</span>
              </a>
            )}
            <Link
              href="/contact#quote-form"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
            >
              Request a quote
            </Link>
            <button
              type="button"
              onClick={() => setOpenPathname((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-white rounded-sm"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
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
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#101C2C]"
          >
            <nav aria-label="Mobile" className="px-4 py-4 flex flex-col">
              {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((item) => {
                const active = item.href === "/" ? pathname === "/" : isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`min-h-[48px] flex items-center px-2 text-lg font-medium border-b border-white/5 ${
                      active ? "text-[#FDBA74]" : "text-[#E2E8F0] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="grid grid-cols-2 gap-3 pt-5">
                <Link
                  href="/contact#quote-form"
                  className="col-span-2 flex items-center justify-center min-h-[48px] text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm"
                >
                  Request a quote
                </Link>
                <a
                  href={`tel:${phoneHref}`}
                  className="flex items-center justify-center gap-2 min-h-[48px] text-sm font-semibold text-white border border-white/25 rounded-sm"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />Call
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[48px] text-sm font-semibold text-white border border-white/25 rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
