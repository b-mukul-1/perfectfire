import { revalidatePath } from "next/cache";

export function revalidateSiteContent(extraPaths: string[] = []) {
  try {
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/products");
    revalidatePath("/services");
    revalidatePath("/projects");
    revalidatePath("/certifications");
    revalidatePath("/blog");
    revalidatePath("/contact");
    revalidatePath("/sitemap.xml");
    for (const p of extraPaths) {
      revalidatePath(p);
    }
  } catch {
    // Ignore when invoked outside Next request lifecycle (e.g. CLI scripts)
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
