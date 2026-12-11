import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession, verifyPassword } from "@/lib/auth";
import { findAdminByEmail, updateAdminPassword } from "@/lib/db";

const schema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z
    .string()
    .min(10, "New password must be at least 10 characters long.")
    .max(128),
});

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid password input." },
      { status: 400 }
    );
  }

  const admin = await findAdminByEmail(session.email);
  if (!admin || !verifyPassword(parsed.data.currentPassword, admin.passwordHash)) {
    return NextResponse.json(
      { error: "Current password is incorrect." },
      { status: 403 }
    );
  }

  await updateAdminPassword(admin.id, parsed.data.newPassword);
  return NextResponse.json({ ok: true, message: "Password updated successfully." });
}
