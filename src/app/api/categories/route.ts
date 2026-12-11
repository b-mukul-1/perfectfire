import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { createCategory, deleteCategory, listCategories } from "@/lib/db";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const catSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().optional(),
  description: z.string().trim().max(300).optional().default(""),
});

export async function GET() {
  return NextResponse.json({ categories: await listCategories() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = catSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Category name is required." }, { status: 400 });
  }
  const slug = slugify(parsed.data.slug || parsed.data.name);
  try {
    const created = await createCategory({
      name: parsed.data.name,
      slug,
      description: parsed.data.description,
    });
    revalidateSiteContent();
    return NextResponse.json({ category: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "A category with that slug already exists." },
      { status: 409 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing category id." }, { status: 400 });
  }
  await deleteCategory(id);
  revalidateSiteContent();
  return NextResponse.json({ ok: true });
}
