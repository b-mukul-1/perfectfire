import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings, updateSiteSettings } from "@/lib/db";
import { revalidateSiteContent } from "@/lib/revalidate";

const settingsUpdateSchema = z.object({
  companyName: z.string().trim().min(2).max(160).optional(),
  tagline: z.string().trim().max(240).optional(),
  addressLine: z.string().trim().max(300).optional(),
  city: z.string().trim().max(120).optional(),
  state: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(20).optional(),
  phone: z.string().trim().max(40).optional(),
  whatsapp: z.string().trim().max(40).optional(),
  email: z.string().trim().max(160).optional(),
  businessHours: z.string().trim().max(160).optional(),
  serviceAreas: z.array(z.string().trim()).optional(),
  aboutSummary: z.string().trim().max(1500).optional(),
  seoDefaultTitle: z.string().trim().max(160).optional(),
  seoDefaultDescription: z.string().trim().max(320).optional(),
  ogDefaultImage: z.string().trim().max(300).optional(),
  googleSiteVerification: z.string().trim().max(200).optional(),
  bingSiteVerification: z.string().trim().max(200).optional(),
  gaMeasurementId: z.string().trim().max(40).optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getSiteSettings();
  return NextResponse.json({ settings });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    const raw = await request.json();
    const parsed = settingsUpdateSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings payload." },
        { status: 400 }
      );
    }
    const updated = await updateSiteSettings(parsed.data);
    revalidateSiteContent();
    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json({ error: "Failed to save settings." }, { status: 500 });
  }
}
