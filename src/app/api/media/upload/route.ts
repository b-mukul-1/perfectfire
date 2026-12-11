import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  addMediaRecord,
  deleteMediaRecord,
  getMediaById,
  listMedia,
} from "@/lib/db";
import { deleteStoredMediaFile, uploadMediaFile } from "@/lib/storage";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ media: await listMedia() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "uploads");
    const altText = String(formData.get("altText") || "");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    const stored = await uploadMediaFile(file, folder);
    const record = await addMediaRecord({
      filename: stored.filename,
      url: stored.url,
      mimeType: stored.mimeType,
      sizeBytes: stored.sizeBytes,
      altText:
        altText ||
        file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " "),
      folder: stored.folder,
    });

    return NextResponse.json({ media: record }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing media id." }, { status: 400 });
  }

  const record = await getMediaById(id);
  if (record && record.folder !== "stock") {
    await deleteStoredMediaFile(record.folder, record.filename);
  }
  await deleteMediaRecord(id);
  return NextResponse.json({ ok: true });
}
