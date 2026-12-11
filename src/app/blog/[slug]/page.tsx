import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import {
  getArticleBySlug,
  getSiteSettings,
  listArticles,
  listProducts,
} from "@/lib/db";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
} from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { FaqAccordion } from "@/components/HomeShowcase";
import { Clock, Calendar, RefreshCw, User, ShieldCheck, BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { preview } = await searchParams;
  const isAdminPreview = preview === "1" ? Boolean(await getAdminSession()) : false;
  const article = await getArticleBySlug(slug, isAdminPreview);

  if (!article) {
    return { title: "Article Not Found" };
  }

  const title = article.seoTitle || article.title;
  const description = article.metaDescription || article.excerpt;
  const image = article.socialImage || article.featuredImage;

  return {
    title,
    description,
    robots:
      article.status === "draft" ? { index: false, follow: false } : undefined,
    alternates: {
      canonical: article.canonicalUrl || `/blog/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: article.publishedAt || article.createdAt,
      modifiedTime: article.updatedAt,
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const { preview } = await searchParams;
  const isAdminPreview = preview === "1" ? Boolean(await getAdminSession()) : false;
  const article = await getArticleBySlug(slug, isAdminPreview);

  if (!article) {
    notFound();
  }

  const settings = await getSiteSettings();
  const allPublished = (await listArticles({ includeDrafts: false })).filter(
    (a) => a.id !== article.id
  );
  const sameClusterArticles = allPublished.filter(
    (a) => a.clusterName === article.clusterName
  );
  const relatedArticles =
    sameClusterArticles.length > 0
      ? sameClusterArticles.slice(0, 3)
      : allPublished.slice(0, 3);
  const products = (await listProducts(false)).slice(0, 4);

  const publishedDate = article.publishedAt || article.createdAt;
  const modifiedDate = article.updatedAt;

  return (
    <PublicShell>
      <AnalyticsTracker
        eventType="blog_view"
        path={`/blog/${article.slug}`}
        sourceSlug={article.slug}
      />
      <JsonLd data={buildArticleJsonLd(article, settings)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ])}
      />
      {article.faqs.length > 0 && (
        <JsonLd data={buildFaqJsonLd(article.faqs)} />
      )}

      {article.status === "draft" && (
        <div className="bg-[#C2410C] text-white text-xs font-semibold py-2 px-4 text-center">
          DRAFT PREVIEW — This article is currently unpublished and visible only to
          logged-in administrators.
        </div>
      )}

      {/* Article Header */}
      <section className="bg-[#101C2C] text-white py-12 sm:py-16 border-b border-[#25384E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: article.categoryName },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span className="text-[#F36B32]">{article.categoryName}</span>
            {article.clusterName && (
              <span className="px-2.5 py-0.5 bg-[#17283B] border border-[#2B4159] text-[#CBD7E4]">
                {article.clusterName}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight max-w-4xl">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#C8D4E2] max-w-3xl leading-relaxed">
            {article.excerpt}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A9BACB]">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#F36B32]" />
              <span>
                By <strong className="text-white">{article.authorName}</strong>
              </span>
            </span>
            {article.reviewerName && (
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#F36B32]" />
                <span>
                  Reviewed by <strong className="text-white">{article.reviewerName}</strong>
                </span>
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F36B32]" />
              <span>
                Published:{" "}
                {new Date(publishedDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-[#F36B32]" />
              <span>
                Updated:{" "}
                {new Date(modifiedDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#F36B32]" />
              {article.readingTimeMinutes} min read
            </span>
          </div>
        </div>
      </section>

      {/* Article Body + Technical Sidebar */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <article className="lg:col-span-8 space-y-10">
              {article.featuredImage && (
                <div className="relative aspect-[16/9] border border-[#D8E0E8] bg-[#101C2C] overflow-hidden">
                  <Image
                    src={article.featuredImage}
                    alt={article.featuredImageAlt || article.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 760px"
                    className="object-cover"
                  />
                </div>
              )}

              <div
                className="article-prose max-w-[68ch]"
                dangerouslySetInnerHTML={{
                  __html: sanitizeArticleHtml(article.contentHtml),
                }}
              />

              {/* In-Article Conversion CTA */}
              <div className="bg-[#17283B] text-white border-l-4 border-[#F36B32] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1.5 max-w-lg">
                  <h2 className="font-display text-xl font-bold">
                    Need Verified Fire Safety Equipment Specifications?
                  </h2>
                  <p className="text-sm text-[#C8D4E2] leading-relaxed">
                    Share your facility hazard profile and unit count to receive OEM
                    datasheets and formal B2B quotations.
                  </p>
                </div>
                <Link
                  href="/contact#quote-form"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors shrink-0 text-center"
                >
                  Request a Quote
                </Link>
              </div>

              {/* Article FAQs (AEO) */}
              {article.faqs.length > 0 && (
                <div className="pt-4 space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                    Frequently Asked Questions
                  </h2>
                  <FaqAccordion faqs={article.faqs} />
                </div>
              )}

              {/* Authoritative References */}
              {article.references.length > 0 && (
                <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-6 space-y-3">
                  <div className="flex items-center gap-2 font-display text-base font-bold text-[#101C2C]">
                    <BookOpen className="w-4 h-4 text-[#B83B08]" />
                    <h2>Authoritative Standards &amp; References</h2>
                  </div>
                  <ul className="space-y-2 text-sm text-[#202A35]">
                    {article.references.map((ref, idx) => (
                      <li key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-[#D8E0E8] last:border-b-0 pb-2 last:pb-0">
                        <span className="font-medium">{ref.title}</span>
                        <span className="text-xs font-mono text-[#526171]">{ref.source}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Author & Technical Review Card */}
              <div className="border border-[#D8E0E8] p-5 bg-white grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs font-mono text-[#526171]">AUTHORED BY</p>
                  <p className="font-display font-bold text-[#101C2C] mt-0.5">
                    {article.authorName}
                  </p>
                  {article.authorRole && (
                    <p className="text-xs text-[#526171]">{article.authorRole}</p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-mono text-[#526171]">TECHNICAL REVIEW</p>
                  <p className="font-display font-bold text-[#101C2C] mt-0.5">
                    {article.reviewerName || "Technical Fire Safety Reviewer"}
                  </p>
                  {article.reviewerRole && (
                    <p className="text-xs text-[#526171]">{article.reviewerRole}</p>
                  )}
                </div>
              </div>

              {article.tags.length > 0 && (
                <div className="pt-4 border-t border-[#D8E0E8] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#526171] mr-1">
                    Topics:
                  </span>
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 bg-[#F2F5F7] border border-[#D8E0E8] text-[#17283B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>

            {/* Sidebar: Internal Links to Equipment & Quote */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#101C2C] text-white p-6 space-y-4 border border-[#25384E]">
                <h2 className="font-display text-xl font-bold">
                  Need Equipment Matched to Your Facility?
                </h2>
                <p className="text-sm text-[#C8D4E2] leading-relaxed">
                  Request verified OEM datasheets and B2B pricing for CO2, ABC Dry
                  Powder, Mechanical Foam, or Water-Mist units.
                </p>
                <Link
                  href="/contact#quote-form"
                  className="flex items-center justify-center w-full min-h-[44px] text-center px-5 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
                >
                  Request a Quote
                </Link>
              </div>

              <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  Explore Fire Equipment
                </h2>
                <ul className="divide-y divide-[#D8E0E8]">
                  {products.map((p) => (
                    <li key={p.id} className="py-3 first:pt-0 last:pb-0">
                      <Link
                        href={`/products/${p.slug}`}
                        className="block group space-y-0.5"
                      >
                        <span className="font-display text-sm font-bold text-[#101C2C] group-hover:text-[#B83B08] transition-colors">
                          {p.name}
                        </span>
                        <span className="block font-mono text-[11px] text-[#526171]">
                          {p.fireClasses.join(" · ")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Topic Cluster Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#D8E0E8] space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                  Related Guides in {article.clusterName || "Fire Safety"}
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex items-center min-h-[44px] text-sm font-semibold text-[#B83B08] hover:underline"
                >
                  Browse All Clusters
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="border border-[#D8E0E8] bg-[#F2F5F7] p-5 hover:border-[#F36B32] transition-colors space-y-2"
                  >
                    <span className="text-xs font-semibold text-[#D93636]">
                      {rel.categoryName}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#101C2C]">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#526171] line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
