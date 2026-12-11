import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getAnalyticsSummary, recordAnalyticsEvent } from "@/lib/db";

const trackSchema = z.object({
  eventType: z.enum([
    "blog_view",
    "blog_to_product_click",
    "blog_to_quote_click",
    "product_view",
  ]),
  path: z.string().max(250).optional().default("/"),
  sourceSlug: z.string().max(200).optional().default(""),
  targetSlug: z.string().max(200).optional().default(""),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ summary: await getAnalyticsSummary() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid telemetry event." }, { status: 400 });
    }
    await recordAnalyticsEvent(parsed.data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Telemetry failed." }, { status: 400 });
  }
}
