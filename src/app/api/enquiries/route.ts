import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { createEnquiry, listEnquiries, updateEnquiryStatus } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { notifyNewEnquiry } from "@/lib/notify";

const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (minimum 2 characters).").max(120),
  company: z.string().trim().max(160).optional().default(""),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact phone number.")
    .max(30),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  location: z.string().trim().max(160).optional().default(""),
  productOrService: z.string().trim().max(200).optional().default(""),
  quantity: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please briefly describe your equipment or project requirement.")
    .max(4000),
  sourcePage: z.string().trim().max(200).optional().default("/"),
  website: z.string().optional().default(""), // honeypot
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ enquiries: await listEnquiries() });
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`enquiry:${ip}`, 8, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many enquiries submitted. Please wait ${limit.retryAfterSec} seconds before submitting again.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Invalid enquiry details.", issues: parsed.error.issues },
        { status: 400 }
      );
    }

    // Silent honeypot drop for bots
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        {
          ok: true,
          enquiryId: "recorded",
          message: "Enquiry recorded. Our team will review your requirement and respond.",
        },
        { status: 201 }
      );
    }

    const { website: _honeypot, ...cleanData } = parsed.data;
    void _honeypot;

    const created = await createEnquiry(cleanData);
    await notifyNewEnquiry(created);

    return NextResponse.json(
      {
        ok: true,
        enquiryId: created.id,
        message: "Enquiry recorded. Our team will review your requirement and respond.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to record enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const schema = z.object({
    id: z.string().min(1),
    status: z.enum(["new", "reviewed", "quoted", "archived"]),
  });
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid status update." }, { status: 400 });
  }
  await updateEnquiryStatus(parsed.data.id, parsed.data.status);
  return NextResponse.json({ ok: true });
}
