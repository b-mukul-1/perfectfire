import React from "react";
import { getSiteSettings, listProducts, listServices } from "@/lib/db";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MotionProvider } from "./MotionPrimitives";

export function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = getSiteSettings();
  const products = listProducts(false);
  const services = listServices(false);

  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-white text-[#202A35]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#C2410C] focus:text-white focus:text-sm focus:font-semibold focus:rounded-sm focus:shadow-lg"
        >
          Skip to main content
        </a>
        <SiteHeader settings={settings} products={products} />
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-24">
          {children}
        </main>
        <SiteFooter settings={settings} products={products} services={services} />
      </div>
    </MotionProvider>
  );
}
