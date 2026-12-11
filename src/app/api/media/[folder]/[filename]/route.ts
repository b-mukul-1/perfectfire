import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ folder: string; filename: string }> }
) {
  const { folder, filename } = await context.params;
  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "");
  const safeFile = path.basename(filename);

  if (!safeFolder || !safeFile || safeFile !== filename) {
    return NextResponse.json({ error: "Invalid media path." }, { status: 400 });
  }

  const filePath = path.join(process.cwd(), "data", "uploads", safeFolder, safeFile);
  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Media file not found." }, { status: 404 });
  }

  const ext = path.extname(safeFile).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return NextResponse.json({ error: "Unsupported media type." }, { status: 403 });
  }

  const fileBuffer = fs.readFileSync(filePath);
  const disposition =
    contentType === "application/pdf"
      ? `attachment; filename="${safeFile}"`
      : `inline; filename="${safeFile}"`;

  return new NextResponse(fileBuffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": disposition,
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
