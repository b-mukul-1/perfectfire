import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { deleteContentPlan, listContentPlans, upsertContentPlan } from "@/lib/db";

const planSchema = z.object({
  id: z.string().optional(),
  topic: z.string().trim().min(3, "Topic title is required."),
  clusterName: z.string().trim().min(2),
  primaryKeyword: z.string().trim().optional().default(""),
  secondaryKeywords: z.array(z.string()).optional().default([]),
  searchIntent: z
    .enum(["Informational", "Commercial", "Transactional", "Local"])
    .default("Informational"),
  categoryName: z.string().trim().optional().default("Fire Safety Awareness"),
  status: z
    .enum(["idea", "research", "draft", "review", "published"])
    .default("idea"),
  assignedAuthor: z.string().trim().optional().default("Perfect Fire Engineers Editorial Desk"),
  technicalReviewer: z.string().trim().optional().default("Technical Fire Safety Reviewer"),
  targetPublishDate: z.string().trim().optional().default(""),
  seoTitle: z.string().trim().optional().default(""),
  metaDescription: z.string().trim().optional().default(""),
  linkedArticleId: z.string().nullable().optional().default(null),
  linkedProductSlug: z.string().trim().optional().default(""),
  notes: z.string().trim().optional().default(""),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ plans: await listContentPlans() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = planSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid content plan payload." },
      { status: 400 }
    );
  }
  const saved = await upsertContentPlan(parsed.data);
  return NextResponse.json({ plan: saved }, { status: parsed.data.id ? 200 : 201 });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing plan id." }, { status: 400 });
  }
  await deleteContentPlan(id);
  return NextResponse.json({ ok: true });
}
