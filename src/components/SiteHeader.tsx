"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone, MessageCircle, ChevronDown, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { SolutionIcon } from "./SolutionVisuals";
import { SOLUTIONS } from "@/lib/solutions";
import type { Product, SiteSettings } from "@/lib/types";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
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
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPathname(null);
    };
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (active: boolean) =>
    `relative min-h-[44px] inline-flex items-center gap-1 py-2 text-[0.95rem] font-medium transition-colors ${
      active ? "text-white" : "text-[#B8C7D9] hover:text-white"
    }`;

  const panel =
    "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 invisible opacity-0 translate-y-1 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0";

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "bg-[#0E1928]/95 backdrop-blur-md border-white/10 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]"
          : "bg-[#101C2C] border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 transition-[height] duration-300 ${scrolled ? "h-[64px]" : "h-[76px]"}`}>
          <Link href="/" className="shrink-0 rounded-sm" aria-label={`${settings.companyName} home`}>
            <BrandMark variant="dark" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              const underline = active && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F36B32]" />;

              if (item.href === "/services") {
                return (
                  <div key={item.href} className="relative group">
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                      {underline}
                    </Link>
                    <div className={`${panel} w-[640px]`}>
                      <div className="rounded-md border border-[#E2E8F0] bg-white p-3 shadow-2xl">
                        <div className="grid grid-cols-2 gap-1">
                          {SOLUTIONS.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="group/item flex items-start gap-3 rounded p-2.5 hover:bg-[#F7F9FB]"
                            >
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#FFF1E8] transition-colors group-hover/item:bg-[#C2410C]">
                                <SolutionIcon name={s.icon} className="h-4 w-4 text-[#C2410C] transition-colors group-hover/item:text-white" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-[#101C2C]">{s.name}</span>
                                <span className="block truncate text-xs text-[#526171]">{s.summary}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/services"
                          className="mt-2 flex items-center justify-between rounded bg-[#101C2C] px-4 py-3 text-sm font-semibold text-white hover:bg-[#17283B]"
                        >
                          See all services and how we work
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              }

              if (item.href === "/products" && products.length > 0) {
                return (
                  <div key={item.href} className="relative group">
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" aria-hidden="true" />
                      {underline}
                    </Link>
                    <div className={`${panel} w-72`}>
                      <div className="rounded-md border border-[#E2E8F0] bg-white p-1.5 shadow-2xl">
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
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#101C2C]"
          >
            <nav aria-label="Mobile" className="max-h-[calc(100vh-76px)] overflow-y-auto px-4 py-4 flex flex-col">
              {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((item) => {
                const active = item.href === "/" ? pathname === "/" : isActive(item.href);
                return (
                  <React.Fragment key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`min-h-[48px] flex items-center px-2 text-lg font-medium border-b border-white/5 ${
                        active ? "text-[#FDBA74]" : "text-[#E2E8F0] hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.href === "/services" && (
                      <div className="grid grid-cols-2 gap-1 border-b border-white/5 py-2">
                        {SOLUTIONS.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="flex min-h-[40px] items-center gap-2 rounded px-2 text-sm text-[#B8C7D9] hover:bg-white/5 hover:text-white"
                          >
                            <SolutionIcon name={s.icon} className="h-4 w-4 shrink-0 text-[#FB923C]" />
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </React.Fragment>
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
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[48px] text-sm font-semibold text-white border border-white/25 rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
