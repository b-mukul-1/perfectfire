import type { Metadata } from "next";
import Script from "next/script";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { getSiteUrl } from "@/lib/seo";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = getSiteUrl();

  const verification: Metadata["verification"] = {};
  if (settings.googleSiteVerification) {
    verification.google = settings.googleSiteVerification;
  }
  if (settings.bingSiteVerification) {
    verification.other = { "msvalidate.01": settings.bingSiteVerification };
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoDefaultTitle || "Perfect Fire Engineers",
      template: `%s | ${settings.companyName}`,
    },
    description: settings.seoDefaultDescription,
    openGraph: {
      type: "website",
      siteName: settings.companyName,
      title: settings.seoDefaultTitle,
      description: settings.seoDefaultDescription,
      url: "/",
      images: [
        {
          url: settings.ogDefaultImage || "/images/hero-fire-protection.jpg",
          width: 1280,
          height: 720,
          alt: `${settings.companyName} — Industrial & Commercial Fire Protection`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoDefaultTitle,
      description: settings.seoDefaultDescription,
    },
    verification,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const gaId = settings.gaMeasurementId?.trim();
  const validGaId = /^G-[A-Z0-9]+$/i.test(gaId) ? gaId : "";

  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-[#202A35] antialiased">
        {validGaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${validGaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${validGaId}');
              `}
            </Script>
          </>
        )}
        {children}
      </body>
    </html>
  );
}
