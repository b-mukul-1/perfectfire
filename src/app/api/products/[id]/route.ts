import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deleteProduct, getProductById, upsertProduct } from "@/lib/db";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const patchProductSchema = z.object({
  name: z.string().trim().min(2).optional(),
  slug: z.string().trim().optional(),
  category: z.string().trim().min(2).optional(),
  shortDescription: z.string().trim().min(5).optional(),
  description: z.string().trim().min(5).optional(),
  productType: z.string().trim().optional(),
  capacity: z.string().trim().optional(),
  material: z.string().trim().optional(),
  extinguishingAgent: z.string().trim().optional(),
  fireClasses: z.array(z.string()).optional(),
  specs: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  applicableStandards: z.array(z.string()).optional(),
  certificationsNote: z.string().trim().optional(),
  usageInfo: z.string().trim().optional(),
  primaryImage: z.string().trim().optional(),
  galleryImages: z.array(z.string()).optional(),
  status: z.enum(["draft", "published"]).optional(),
  verificationStatus: z.enum(["verified", "pending_verification"]).optional(),
  seoTitle: z.string().trim().optional(),
  seoDescription: z.string().trim().optional(),
  sortOrder: z.number().int().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const existing = await getProductById(id);
  if (!existing) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  const raw = await request.json();
  const parsed = patchProductSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid product update payload." },
      { status: 400 }
    );
  }
  const body = parsed.data;
  const updated = await upsertProduct({
    ...existing,
    ...body,
    slug: body.slug ? slugify(body.slug) || existing.slug : existing.slug,
    id: existing.id,
  });
  revalidateSiteContent([`/products/${existing.slug}`, `/products/${updated.slug}`]);
  return NextResponse.json({ product: updated });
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
  const existing = await getProductById(id);
  if (!existing) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }
  await deleteProduct(id);
  revalidateSiteContent([`/products/${existing.slug}`]);
  return NextResponse.json({ ok: true });
}
