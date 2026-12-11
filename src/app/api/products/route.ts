import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getProductBySlug, listProducts, upsertProduct } from "@/lib/db";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2),
  slug: z.string().trim().optional().default(""),
  category: z.string().trim().min(2),
  shortDescription: z.string().trim().min(5),
  description: z.string().trim().min(5),
  productType: z.string().trim().optional().default(""),
  capacity: z.string().trim().optional().default(""),
  material: z.string().trim().optional().default(""),
  extinguishingAgent: z.string().trim().optional().default(""),
  fireClasses: z.array(z.string()).optional().default([]),
  specs: z
    .array(z.object({ label: z.string(), value: z.string() }))
    .optional()
    .default([]),
  applicableStandards: z.array(z.string()).optional().default([]),
  certificationsNote: z.string().trim().optional().default(""),
  usageInfo: z.string().trim().optional().default(""),
  primaryImage: z.string().trim().optional().default(""),
  galleryImages: z.array(z.string()).optional().default([]),
  status: z.enum(["draft", "published"]).default("draft"),
  verificationStatus: z
    .enum(["verified", "pending_verification"])
    .default("pending_verification"),
  seoTitle: z.string().trim().optional().default(""),
  seoDescription: z.string().trim().optional().default(""),
  sortOrder: z.number().int().optional().default(0),
});

export async function GET(request: Request) {
  const session = await getAdminSession();
  const { searchParams } = new URL(request.url);
  const includeDrafts = Boolean(session) && searchParams.get("all") !== "0";
  return NextResponse.json({ products: await listProducts(includeDrafts) });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid product payload." },
      { status: 400 }
    );
  }
  const data = parsed.data;
  let finalSlug = slugify(data.slug || data.name);
  const existing = await getProductBySlug(finalSlug, true);
  if (existing && existing.id !== data.id) {
    finalSlug = `${finalSlug}-${Date.now().toString(36).slice(-4)}`;
  }

  const saved = await upsertProduct({
    ...data,
    slug: finalSlug,
    galleryImages:
      data.galleryImages.length > 0
        ? data.galleryImages
        : data.primaryImage
          ? [data.primaryImage]
          : [],
  });
  revalidateSiteContent([`/products/${saved.slug}`]);
  return NextResponse.json({ product: saved }, { status: data.id ? 200 : 201 });
}
