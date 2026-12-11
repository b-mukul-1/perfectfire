import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import {
  listCertifications,
  listProjects,
  listServices,
  upsertCertification,
  upsertProject,
  upsertService,
} from "@/lib/db";
import { revalidateSiteContent, slugify } from "@/lib/revalidate";

const serviceSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  title: z.string().trim().min(2),
  shortDescription: z.string().trim().min(2),
  fullDescription: z.string().trim().min(2),
  applicableStandards: z.array(z.string()).default([]),
  status: z.enum(["draft", "published"]).default("draft"),
  verificationNote: z.string().default(""),
  sortOrder: z.number().int().default(0),
});

const projectSchema = z.object({
  id: z.string().optional(),
  slug: z.string().optional(),
  title: z.string().trim().min(2),
  facilityType: z.string().trim().min(2),
  location: z.string().trim().min(2),
  description: z.string().trim().min(2),
  equipmentSupplied: z.string().default(""),
  imageUrl: z.string().default(""),
  status: z.enum(["draft", "published"]).default("draft"),
});

const certificationSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2),
  issuingBody: z.string().trim().min(2),
  standardCode: z.string().trim().min(1),
  scope: z.string().trim().min(2),
  documentUrl: z.string().default(""),
  imageUrl: z.string().default(""),
  isStandardReference: z.boolean().default(false),
  status: z.enum(["draft", "published"]).default("draft"),
});

export async function GET(request: Request) {
  const session = await getAdminSession();
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const includeDrafts = Boolean(session);

  if (type === "services") {
    return NextResponse.json({ items: await listServices(includeDrafts) });
  }
  if (type === "projects") {
    return NextResponse.json({ items: await listProjects(includeDrafts) });
  }
  if (type === "certifications") {
    return NextResponse.json({ items: await listCertifications(includeDrafts) });
  }
  return NextResponse.json({
    services: await listServices(includeDrafts),
    projects: await listProjects(includeDrafts),
    certifications: await listCertifications(includeDrafts),
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();
  const { type, data } = body as { type?: string; data?: unknown };

  if (type === "service") {
    const parsed = serviceSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service payload." },
        { status: 400 }
      );
    }
    const saved = await upsertService({
      ...parsed.data,
      slug: slugify(parsed.data.slug || parsed.data.title),
    });
    revalidateSiteContent();
    return NextResponse.json({ item: saved });
  }

  if (type === "project") {
    const parsed = projectSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project payload." },
        { status: 400 }
      );
    }
    const saved = await upsertProject({
      ...parsed.data,
      slug: slugify(parsed.data.slug || parsed.data.title),
    });
    revalidateSiteContent();
    return NextResponse.json({ item: saved });
  }

  if (type === "certification") {
    const parsed = certificationSchema.safeParse(data);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid certification payload." },
        { status: 400 }
      );
    }
    const saved = await upsertCertification(parsed.data);
    revalidateSiteContent();
    return NextResponse.json({ item: saved });
  }

  return NextResponse.json({ error: "Invalid entity type." }, { status: 400 });
}
