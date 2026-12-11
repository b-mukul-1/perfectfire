import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export interface StoredFileResult {
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  folder: string;
}

// SVG intentionally excluded to prevent stored XSS payloads
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
]);

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

function validateMagicBytes(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;

  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimeType === "image/avif") {
    const boxType = buffer.subarray(4, 8).toString("ascii");
    const brand = buffer.subarray(8, 12).toString("ascii");
    return boxType === "ftyp" && (brand === "avif" || brand === "avis" || brand === "mif1");
  }
  if (mimeType === "application/pdf") {
    return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  return false;
}

export function sanitizeFilename(raw: string, mimeType: string): string {
  const extMap: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/avif": ".avif",
    "application/pdf": ".pdf",
  };
  const safeExt = extMap[mimeType] || path.extname(raw).toLowerCase() || ".bin";
  const base = path
    .basename(raw, path.extname(raw))
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "upload"}-${crypto.randomBytes(4).toString("hex")}${safeExt}`;
}

export async function uploadMediaFile(
  file: File,
  folder = "uploads"
): Promise<StoredFileResult> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error(
      `Unsupported file type (${file.type || "unknown"}). Allowed: JPG, PNG, WebP, AVIF, PDF.`
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("File exceeds maximum allowed size of 10 MB.");
  }

  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "").toLowerCase() || "uploads";
  const buffer = Buffer.from(await file.arrayBuffer());

  if (!validateMagicBytes(buffer, file.type)) {
    throw new Error("File binary signature does not match declared file type.");
  }

  const filename = sanitizeFilename(file.name, file.type);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseServiceKey) {
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const objectPath = `${safeFolder}/${filename}`;
    const { error } = await supabase.storage
      .from("perfect-fire-media")
      .upload(objectPath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      throw new Error(`Supabase storage upload failed: ${error.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("perfect-fire-media")
      .getPublicUrl(objectPath);

    return {
      filename,
      url: publicUrlData.publicUrl,
      mimeType: file.type,
      sizeBytes: buffer.length,
      folder: safeFolder,
    };
  }

  const uploadDir = path.join(process.cwd(), "data", "uploads", safeFolder);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  const destPath = path.join(uploadDir, filename);
  fs.writeFileSync(destPath, buffer);

  return {
    filename,
    url: `/api/media/${safeFolder}/${filename}`,
    mimeType: file.type,
    sizeBytes: buffer.length,
    folder: safeFolder,
  };
}

export async function deleteStoredMediaFile(
  folder: string,
  filename: string
): Promise<void> {
  const safeFolder = folder.replace(/[^a-z0-9-_]/gi, "").toLowerCase();
  const safeFile = path.basename(filename);
  if (!safeFolder || !safeFile || safeFolder === "stock") return;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseServiceKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseServiceKey);
      await supabase.storage
        .from("perfect-fire-media")
        .remove([`${safeFolder}/${safeFile}`]);
    } catch {
      // Ignore missing cloud object
    }
    return;
  }

  const filePath = path.join(process.cwd(), "data", "uploads", safeFolder, safeFile);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
}
