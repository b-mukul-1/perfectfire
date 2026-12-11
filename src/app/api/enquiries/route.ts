import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { countRecentEnquiriesByPhone, createEnquiry, listEnquiries, updateEnquiryStatus } from "@/lib/db";
import { INDIAN_MOBILE_ERROR, normalizeIndianMobile } from "@/lib/phone";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { notifyNewEnquiry } from "@/lib/notify";

const LINK_PATTERN = /(https?:\/\/|www\.|\.(com|net|org|ru|xyz|top|info)\b)/i;

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (minimum 2 characters).")
    .max(120)
    .refine((v) => !LINK_PATTERN.test(v), "Please enter your name without web links.")
    .refine((v) => /\p{L}/u.test(v), "Please enter your name."),
  company: z
    .string()
    .trim()
    .max(160)
    .optional()
    .default("")
    .refine((v) => !LINK_PATTERN.test(v), "Please enter the company name without web links."),
  phone: z
    .string()
    .trim()
    .max(30)
    .transform((v, ctx) => {
      const normalized = normalizeIndianMobile(v);
      if (!normalized) {
        ctx.addIssue({ code: "custom", message: INDIAN_MOBILE_ERROR });
        return z.NEVER;
      }
      return normalized;
    }),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  location: z.string().trim().max(160).optional().default(""),
  productOrService: z.string().trim().max(200).optional().default(""),
  quantity: z.string().trim().max(100).optional().default(""),
  message: z
    .string()
    .trim()
    .min(8, "Please briefly describe your requirement.")
    .max(4000)
    .refine((v) => (v.match(/https?:\/\/|www\./gi) || []).length <= 2, "Please remove the extra web links from your message."),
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

    // Same number, many requests: works across all server instances.
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    if ((await countRecentEnquiriesByPhone(cleanData.phone, since)) >= 3) {
      return NextResponse.json(
        { error: "We already have your recent enquiries. Our team will contact you soon, or message us on WhatsApp." },
        { status: 429 }
      );
    }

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
