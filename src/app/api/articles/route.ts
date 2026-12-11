import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getArticleBySlug, listArticles, upsertArticle } from "@/lib/db";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { DEFAULT_QC_EMPTY } from "@/lib/seed-data";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const qcSchema = z.object({
  factualAccuracy: z.boolean().default(false),
  standardsVerified: z.boolean().default(false),
  grammarChecked: z.boolean().default(false),
  internalLinksVerified: z.boolean().default(false),
  altTextVerified: z.boolean().default(false),
  seoMetadataValidated: z.boolean().default(false),
  structuredDataReviewed: z.boolean().default(false),
  humanTechnicalReview: z.boolean().default(false),
});

const articleInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3, "Article title is required."),
  slug: z.string().trim().optional().default(""),
  excerpt: z.string().trim().optional().default(""),
  contentHtml: z.string().optional().default("<p></p>"),
  contentJson: z.string().nullable().optional().default(null),
  featuredImage: z.string().trim().optional().default(""),
  featuredImageAlt: z.string().trim().optional().default(""),
  categoryId: z.string().nullable().optional().default(null),
  categoryName: z.string().trim().optional().default("Fire Safety Awareness"),
  clusterName: z.string().trim().optional().default("Cluster A — Fire Extinguishers"),
  primaryKeyword: z.string().trim().optional().default(""),
  secondaryKeywords: z.array(z.string()).optional().default([]),
  searchIntent: z.enum(["Informational", "Commercial", "Transactional", "Local"]).optional().default("Informational"),
  tags: z.array(z.string()).optional().default([]),
  authorName: z.string().trim().optional().default("Perfect Fire Engineers Editorial Desk"),
  authorRole: z.string().trim().optional().default("Fire Safety Technical Research"),
  reviewerName: z.string().trim().optional().default("Technical Fire Safety Reviewer"),
  reviewerRole: z.string().trim().optional().default("Standards & Product Verification"),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional().default([]),
  references: z.array(z.object({ title: z.string(), source: z.string() })).optional().default([]),
  qcChecklist: qcSchema.optional().default(DEFAULT_QC_EMPTY),
  seoTitle: z.string().trim().optional().default(""),
  metaDescription: z.string().trim().optional().default(""),
  socialImage: z.string().trim().optional().default(""),
  canonicalUrl: z.string().trim().optional().default(""),
  status: z.enum(["draft", "published"]).default("draft"),
  publishedAt: z.string().nullable().optional().default(null),
});

export async function GET(request: Request) {
  const session = await getAdminSession();
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const includeDrafts = Boolean(session) && searchParams.get("all") !== "0";

  const articles = await listArticles({ includeDrafts, categorySlug: category });
  return NextResponse.json({ articles });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = articleInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article data." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    let finalSlug = slugify(data.slug || data.title);
    if (!finalSlug) {
      finalSlug = `article-${Date.now()}`;
    }

    const existingWithSlug = await getArticleBySlug(finalSlug, true);
    if (existingWithSlug && existingWithSlug.id !== data.id) {
      finalSlug = `${finalSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const cleanHtml = sanitizeArticleHtml(data.contentHtml);

    const saved = await upsertArticle({
      ...data,
      contentHtml: cleanHtml,
      slug: finalSlug,
      excerpt:
        data.excerpt ||
        cleanHtml.replace(/<[^>]+>/g, " ").trim().slice(0, 180),
    });

    revalidateSiteContent([`/blog/${saved.slug}`]);
    return NextResponse.json({ article: saved }, { status: data.id ? 200 : 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save article." },
      { status: 500 }
    );
  }
}
