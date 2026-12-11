import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deleteArticle, getArticleById, upsertArticle } from "@/lib/db";
import { sanitizeArticleHtml } from "@/lib/sanitize";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const patchArticleSchema = z.object({
  slug: z.string().trim().optional(),
  title: z.string().trim().min(3).optional(),
  excerpt: z.string().trim().optional(),
  contentHtml: z.string().optional(),
  contentJson: z.string().nullable().optional(),
  featuredImage: z.string().trim().optional(),
  featuredImageAlt: z.string().trim().optional(),
  categoryId: z.string().nullable().optional(),
  categoryName: z.string().trim().optional(),
  clusterName: z.string().trim().optional(),
  primaryKeyword: z.string().trim().optional(),
  secondaryKeywords: z.array(z.string()).optional(),
  searchIntent: z
    .enum(["Informational", "Commercial", "Transactional", "Local"])
    .optional(),
  tags: z.array(z.string()).optional(),
  authorName: z.string().trim().optional(),
  authorRole: z.string().trim().optional(),
  reviewerName: z.string().trim().optional(),
  reviewerRole: z.string().trim().optional(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  references: z
    .array(z.object({ title: z.string(), source: z.string() }))
    .optional(),
  qcChecklist: z
    .object({
      factualAccuracy: z.boolean(),
      standardsVerified: z.boolean(),
      grammarChecked: z.boolean(),
      internalLinksVerified: z.boolean(),
      altTextVerified: z.boolean(),
      seoMetadataValidated: z.boolean(),
      structuredDataReviewed: z.boolean(),
      humanTechnicalReview: z.boolean(),
    })
    .optional(),
  seoTitle: z.string().trim().optional(),
  metaDescription: z.string().trim().optional(),
  socialImage: z.string().trim().optional(),
  canonicalUrl: z.string().trim().optional(),
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z.string().nullable().optional(),
});

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const article = await getArticleById(id);
  if (!article) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const existing = await getArticleById(id);
  if (!existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }

  const rawBody = await request.json();
  const parsed = patchArticleSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid article update payload." },
      { status: 400 }
    );
  }
  const body = parsed.data;
  const nextSlug = body.slug ? slugify(body.slug) : existing.slug;
  const cleanHtml =
    body.contentHtml !== undefined
      ? sanitizeArticleHtml(body.contentHtml)
      : existing.contentHtml;

  const updated = await upsertArticle({
    id: existing.id,
    slug: nextSlug || existing.slug,
    title: body.title ?? existing.title,
    excerpt: body.excerpt ?? existing.excerpt,
    contentHtml: cleanHtml,
    contentJson: body.contentJson !== undefined ? body.contentJson : existing.contentJson,
    featuredImage: body.featuredImage ?? existing.featuredImage,
    featuredImageAlt: body.featuredImageAlt ?? existing.featuredImageAlt,
    categoryId: body.categoryId !== undefined ? body.categoryId : existing.categoryId,
    categoryName: body.categoryName ?? existing.categoryName,
    clusterName: body.clusterName ?? existing.clusterName,
    primaryKeyword: body.primaryKeyword ?? existing.primaryKeyword,
    secondaryKeywords: body.secondaryKeywords ?? existing.secondaryKeywords,
    searchIntent: body.searchIntent ?? existing.searchIntent,
    tags: body.tags ?? existing.tags,
    authorName: body.authorName ?? existing.authorName,
    authorRole: body.authorRole ?? existing.authorRole,
    reviewerName: body.reviewerName ?? existing.reviewerName,
    reviewerRole: body.reviewerRole ?? existing.reviewerRole,
    faqs: body.faqs ?? existing.faqs,
    references: body.references ?? existing.references,
    qcChecklist: body.qcChecklist ?? existing.qcChecklist,
    seoTitle: body.seoTitle ?? existing.seoTitle,
    metaDescription: body.metaDescription ?? existing.metaDescription,
    socialImage: body.socialImage ?? existing.socialImage,
    canonicalUrl: body.canonicalUrl ?? existing.canonicalUrl,
    status: body.status ?? existing.status,
    publishedAt: body.publishedAt !== undefined ? body.publishedAt : existing.publishedAt,
  });

  revalidateSiteContent([`/blog/${existing.slug}`, `/blog/${updated.slug}`]);
  return NextResponse.json({ article: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { id } = await context.params;
  const existing = await getArticleById(id);
  if (!existing) {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
  await deleteArticle(id);
  revalidateSiteContent([`/blog/${existing.slug}`]);
  return NextResponse.json({ ok: true });
}
