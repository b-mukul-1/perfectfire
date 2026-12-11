import React from "react";
import { MessageCircle } from "lucide-react";
import { getSiteSettings, listProducts } from "@/lib/db";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MotionProvider } from "./MotionPrimitives";
import { REVEAL_BOOT_SCRIPT, RevealObserver } from "./RevealObserver";

export async function PublicShell({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const products = await listProducts(false);
  const whatsappNumber = (settings.whatsapp || settings.phone).replace(/\D/g, "");

  return (
    <MotionProvider>
      <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT_SCRIPT }} />
      <RevealObserver />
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
        <SiteFooter settings={settings} />
        {whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Perfect Fire Engineers, I would like to request a fire equipment quote.")}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lg shadow-black/20 hover:bg-[#178A45] transition-colors"
          >
            <MessageCircle className="h-7 w-7" aria-hidden="true" />
          </a>
        )}
      </div>
    </MotionProvider>
  );
}
