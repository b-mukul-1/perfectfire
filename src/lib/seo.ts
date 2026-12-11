import type { Article, Product, SiteSettings } from "./types";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function buildOrganizationJsonLd(settings: SiteSettings) {
  const url = getSiteUrl();
  const hasVerifiedLocation = Boolean(
    settings.addressLine.trim() && settings.phone.trim()
  );

  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": hasVerifiedLocation ? "LocalBusiness" : "Organization",
    name: settings.companyName,
    url,
    description: settings.aboutSummary,
    logo: `${url}/images/logo.svg`,
  };

  if (settings.email.trim()) {
    base.email = settings.email.trim();
  }
  if (settings.phone.trim()) {
    base.telephone = settings.phone.trim();
  }
  if (settings.addressLine.trim()) {
    base.address = {
      "@type": "PostalAddress",
      streetAddress: settings.addressLine.trim(),
      addressLocality: settings.city || "New Delhi",
      addressRegion: settings.state || "Delhi",
      postalCode: settings.postalCode || undefined,
      addressCountry: "IN",
    };
  }
  if (settings.serviceAreas.length > 0) {
    base.areaServed = settings.serviceAreas;
  }
  return base;
}

export function buildWebsiteJsonLd(settings: SiteSettings) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.companyName,
    url,
    description: settings.seoDefaultDescription,
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${url}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildProductJsonLd(product: Product, settings: SiteSettings) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    category: product.category,
    image: product.primaryImage ? `${url}${product.primaryImage}` : undefined,
    material: product.material || undefined,
    brand: {
      "@type": "Brand",
      name: settings.companyName,
    },
    url: `${url}/products/${product.slug}`,
  };
}

export function buildArticleJsonLd(article: Article, settings: SiteSettings) {
  const url = getSiteUrl();
  const articleUrl = `${url}/blog/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription || article.excerpt,
    image: article.featuredImage ? `${url}${article.featuredImage}` : undefined,
    datePublished: article.publishedAt || article.createdAt,
    dateModified: article.updatedAt,
    author: {
      "@type": /desk|team|engineers|editorial/i.test(article.authorName)
        ? "Organization"
        : "Person",
      name: article.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: settings.companyName,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
