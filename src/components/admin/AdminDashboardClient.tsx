"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type {
  Article,
  Category,
  CertificationItem,
  EnquiryItem,
  MediaItem,
  Product,
  ProjectItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";
import { BrandMark } from "@/components/BrandMark";
import { TipTapEditor } from "./TipTapEditor";
import {
  ConfirmDialog,
  type ConfirmationOptions,
} from "./ConfirmDialog";
import { ProductManagerPanel } from "./ProductManagerPanel";
import {
  VerificationEntitiesPanel,
  WebsiteAndSeoSettingsPanel,
} from "./SettingsAndEntitiesPanels";
import {
  LayoutDashboard,
  FileText,
  PenSquare,
  FolderTree,
  Image as ImageIcon,
  Package,
  Inbox,
  ShieldCheck,
  Search,
  Settings,
  LogOut,
  ExternalLink,
  Upload,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  Copy,
  RotateCcw,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "blogs"
  | "editor"
  | "categories"
  | "media"
  | "products"
  | "enquiries"
  | "verification"
  | "seo"
  | "settings";

interface AdminDashboardClientProps {
  user: { email: string; name: string; role: string };
  initialSettings: SiteSettings;
  initialArticles: Article[];
  initialCategories: Category[];
  initialProducts: Product[];
  initialMedia: MediaItem[];
  initialEnquiries: EnquiryItem[];
  initialServices: ServiceItem[];
  initialProjects: ProjectItem[];
  initialCertifications: CertificationItem[];
}

interface BlogFormState {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  contentHtml: string;
  contentJson: string | null;
  featuredImage: string;
  categoryId: string;
  categoryName: string;
  tagsText: string;
  authorName: string;
  authorRole: string;
  seoTitle: string;
  metaDescription: string;
  socialImage: string;
  canonicalUrl: string;
  status: "draft" | "published";
  publishedAt: string;
}

const AUTOSAVE_KEY_PREFIX = "pfe_blog_autosave_";

function makeBlankBlog(categories: Category[]): BlogFormState {
  const firstCat = categories[0];
  return {
    title: "",
    slug: "",
    excerpt: "",
    contentHtml: "<p></p>",
    contentJson: null,
    featuredImage: "",
    categoryId: firstCat?.id || "",
    categoryName: firstCat?.name || "Fire Safety Awareness",
    tagsText: "",
    authorName: "Perfect Fire Engineers Technical Desk",
    authorRole: "Fire Safety Engineering Content",
    seoTitle: "",
    metaDescription: "",
    socialImage: "",
    canonicalUrl: "",
    status: "draft",
    publishedAt: new Date().toISOString().slice(0, 16),
  };
}

function toSlug(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AdminDashboardClient({
  user,
  initialSettings,
  initialArticles,
  initialCategories,
  initialProducts,
  initialMedia,
  initialEnquiries,
  initialServices,
  initialProjects,
  initialCertifications,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationOptions | null>(null);
  const [confirmationBusy, setConfirmationBusy] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [certifications, setCertifications] = useState<CertificationItem[]>(
    initialCertifications
  );

  // Blog list filter
  const [blogFilter, setBlogFilter] = useState<"all" | "published" | "draft">("all");
  const [blogSearch, setBlogSearch] = useState("");

  // Blog editor state
  const [blogForm, setBlogForm] = useState<BlogFormState>(() =>
    makeBlankBlog(initialCategories)
  );
  const [slugLocked, setSlugLocked] = useState(false);
  const [editorRevision, setEditorRevision] = useState(0);
  const [savingBlog, setSavingBlog] = useState(false);
  const [autosavedTime, setAutosavedTime] = useState<string | null>(null);
  const [recoverableDraft, setRecoverableDraft] = useState<BlogFormState | null>(null);

  // Category creation state
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  // Media upload state
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [mediaAltText, setMediaAltText] = useState("");

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(msg: string, error = false) {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ msg, error });
    toastTimerRef.current = setTimeout(() => setToast(null), 4000);
  }

  async function runConfirmation() {
    if (!confirmation) return;
    setConfirmationBusy(true);
    try {
      await confirmation.onConfirm();
      setConfirmation(null);
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "The action could not be completed.",
        true
      );
    } finally {
      setConfirmationBusy(false);
    }
  }

  async function refreshAll() {
    const [artRes, catRes, prodRes, medRes, enqRes, setRes, entRes] =
      await Promise.all([
        fetch("/api/articles"),
        fetch("/api/categories"),
        fetch("/api/products"),
        fetch("/api/media/upload"),
        fetch("/api/enquiries"),
        fetch("/api/settings"),
        fetch("/api/cms-entities"),
      ]);
    if (artRes.ok) setArticles((await artRes.json()).articles);
    if (catRes.ok) setCategories((await catRes.json()).categories);
    if (prodRes.ok) setProducts((await prodRes.json()).products);
    if (medRes.ok) setMedia((await medRes.json()).media);
    if (enqRes.ok) setEnquiries((await enqRes.json()).enquiries);
    if (setRes.ok) setSettings((await setRes.json()).settings);
    if (entRes.ok) {
      const ent = await entRes.json();
      setServices(ent.services || []);
      setProjects(ent.projects || []);
      setCertifications(ent.certifications || []);
    }
  }

  async function uploadFile(file: File, folder = "uploads", alt = ""): Promise<MediaItem> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    if (alt) fd.append("altText", alt);

    const res = await fetch("/api/media/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Upload failed");
    }
    setMedia((prev) => [data.media, ...prev]);
    return data.media as MediaItem;
  }

  // Autosave continuously so switching tabs never discards the latest edits.
  useEffect(() => {
    if (!blogForm.title && blogForm.contentHtml === "<p></p>") return;

    const key = `${AUTOSAVE_KEY_PREFIX}${blogForm.id || "new"}`;
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(key, JSON.stringify(blogForm));
        setAutosavedTime(new Date().toLocaleTimeString());
      } catch {
        // Ignore quota errors; the in-memory editor state is still preserved.
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [blogForm]);

  // Check for recoverable draft when opening New Blog editor
  function openNewBlog() {
    const blank = makeBlankBlog(categories);
    setBlogForm(blank);
    setEditorRevision((revision) => revision + 1);
    setSlugLocked(false);
    setAutosavedTime(null);
    try {
      const saved = localStorage.getItem(`${AUTOSAVE_KEY_PREFIX}new`);
      if (saved) {
        const parsed = JSON.parse(saved) as BlogFormState;
        if (parsed.title || (parsed.contentHtml && parsed.contentHtml !== "<p></p>")) {
          setRecoverableDraft(parsed);
        }
      } else {
        setRecoverableDraft(null);
      }
    } catch {
      setRecoverableDraft(null);
    }
    setTab("editor");
  }

  function openEditBlog(art: Article) {
    setRecoverableDraft(null);
    setEditorRevision((revision) => revision + 1);
    setSlugLocked(true);
    setAutosavedTime(null);
    setBlogForm({
      id: art.id,
      title: art.title,
      slug: art.slug,
      excerpt: art.excerpt,
      contentHtml: art.contentHtml,
      contentJson: art.contentJson,
      featuredImage: art.featuredImage,
      categoryId: art.categoryId || "",
      categoryName: art.categoryName,
      tagsText: art.tags.join(", "),
      authorName: art.authorName,
      authorRole: art.authorRole,
      seoTitle: art.seoTitle,
      metaDescription: art.metaDescription,
      socialImage: art.socialImage,
      canonicalUrl: art.canonicalUrl,
      status: art.status,
      publishedAt: art.publishedAt
        ? art.publishedAt.slice(0, 16)
        : new Date().toISOString().slice(0, 16),
    });
    setTab("editor");
  }

  async function submitBlog(
    targetStatus: "draft" | "published",
    openPreviewAfter = false
  ) {
    if (!blogForm.title.trim()) {
      showToast("Please enter an article title before saving.", true);
      return;
    }

    setSavingBlog(true);
    try {
      const payload = {
        id: blogForm.id,
        title: blogForm.title,
        slug: blogForm.slug || toSlug(blogForm.title),
        excerpt: blogForm.excerpt,
        contentHtml: blogForm.contentHtml,
        contentJson: blogForm.contentJson,
        featuredImage: blogForm.featuredImage,
        categoryId: blogForm.categoryId || null,
        categoryName: blogForm.categoryName,
        tags: blogForm.tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        authorName: blogForm.authorName,
        authorRole: blogForm.authorRole,
        seoTitle: blogForm.seoTitle,
        metaDescription: blogForm.metaDescription,
        socialImage: blogForm.socialImage || blogForm.featuredImage,
        canonicalUrl: blogForm.canonicalUrl,
        status: targetStatus,
        publishedAt: blogForm.publishedAt
          ? new Date(blogForm.publishedAt).toISOString()
          : null,
      };

      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Failed to save article.", true);
        return;
      }

      const saved = data.article as Article;
      try {
        localStorage.removeItem(`${AUTOSAVE_KEY_PREFIX}${blogForm.id || "new"}`);
        localStorage.removeItem(`${AUTOSAVE_KEY_PREFIX}${saved.id}`);
      } catch {
        // ignore
      }
      setRecoverableDraft(null);
      setBlogForm((prev) => ({
        ...prev,
        id: saved.id,
        slug: saved.slug,
        status: saved.status,
      }));
      setSlugLocked(true);

      await refreshAll();
      showToast(
        targetStatus === "published"
          ? `Published "${saved.title}" — live on /blog and sitemap.`
          : `Saved draft "${saved.title}".`
      );

      if (openPreviewAfter) {
        window.open(`/blog/${saved.slug}?preview=1`, "_blank", "noopener,noreferrer");
      }
    } finally {
      setSavingBlog(false);
    }
  }

  async function togglePublishBlog(art: Article) {
    const nextStatus = art.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/articles/${art.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      await refreshAll();
      showToast(
        nextStatus === "published"
          ? `Published "${art.title}".`
          : `Unpublished "${art.title}" (moved to Draft).`
      );
    }
  }

  function deleteBlog(id: string, title: string) {
    setConfirmation({
      title: "Delete this article?",
      description: `“${title}” will be permanently removed from the blog and sitemap. This cannot be undone.`,
      confirmLabel: "Delete article",
      onConfirm: async () => {
        const res = await fetch(`/api/articles/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "The article could not be deleted.");
        await refreshAll();
        showToast(`Deleted "${title}".`);
        if (tab === "editor" && blogForm.id === id) {
          localStorage.removeItem(`${AUTOSAVE_KEY_PREFIX}${id}`);
          setBlogForm(makeBlankBlog(categories));
          setEditorRevision((revision) => revision + 1);
          setTab("blogs");
        }
      },
    });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filteredBlogs = useMemo(() => {
    return articles.filter((a) => {
      const statusOk = blogFilter === "all" || a.status === blogFilter;
      const q = blogSearch.trim().toLowerCase();
      const searchOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.categoryName.toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }, [articles, blogFilter, blogSearch]);

  const publishedBlogsCount = articles.filter((a) => a.status === "published").length;
  const draftBlogsCount = articles.filter((a) => a.status === "draft").length;
  const publishedProductsCount = products.filter((p) => p.status === "published").length;
  const draftProductsCount = products.filter((p) => p.status === "draft").length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "blogs", label: "All Blogs", icon: <FileText className="w-4 h-4" />, badge: articles.length },
    { id: "editor", label: "Blog Editor", icon: <PenSquare className="w-4 h-4" /> },
    { id: "categories", label: "Categories", icon: <FolderTree className="w-4 h-4" /> },
    { id: "media", label: "Media Library", icon: <ImageIcon className="w-4 h-4" /> },
    { id: "products", label: "Products", icon: <Package className="w-4 h-4" /> },
    { id: "enquiries", label: "Enquiries", icon: <Inbox className="w-4 h-4" />, badge: newEnquiriesCount || undefined },
    { id: "verification", label: "Verification", icon: <ShieldCheck className="w-4 h-4" /> },
    { id: "seo", label: "SEO Settings", icon: <Search className="w-4 h-4" /> },
    { id: "settings", label: "Website Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F2F5F7] text-[#202A35] flex flex-col lg:flex-row">
      {/* Toast Notification */}
      {toast && (
        <div
          role={toast.error ? "alert" : "status"}
          aria-live={toast.error ? "assertive" : "polite"}
          className={`fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 z-[100] max-w-md px-5 py-3 rounded-xs shadow-lg text-sm font-medium text-white ${
            toast.error ? "bg-[#991B1B]" : "bg-[#101C2C] border-l-4 border-[#F36B32]"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {confirmation && (
        <ConfirmDialog
          {...confirmation}
          busy={confirmationBusy}
          onConfirm={runConfirmation}
          onClose={() => {
            if (!confirmationBusy) setConfirmation(null);
          }}
        />
      )}

      {/* Left Sidebar */}
      <aside className="w-full lg:w-64 bg-[#101C2C] text-white shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#25384E]">
        <div>
          <div className="px-5 py-5 border-b border-[#25384E]">
            <Link href="/" className="block">
              <BrandMark variant="dark" />
            </Link>
            <p className="mt-3 text-[11px] font-mono text-[#9FB0C3]">
              CMS · {user.email}
            </p>
          </div>

          <nav aria-label="Admin sections" className="p-3 flex overflow-x-auto lg:overflow-visible lg:flex-col gap-1">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setTab(item.id)}
                  className={`min-h-[44px] shrink-0 flex items-center justify-between gap-2 px-3.5 py-2.5 text-sm font-medium rounded-xs whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#C2410C] text-white"
                      : "text-[#CBD7E4] hover:bg-[#17283B] hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[11px] font-mono px-1.5 py-0.5 rounded-xs ${
                        active ? "bg-white/20 text-white" : "bg-[#17283B] text-[#9FB0C3]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#25384E] flex items-center justify-between gap-2">
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs text-[#CBD7E4] hover:text-white"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-xs text-[#F36B32] hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#101C2C]">
                  Operations &amp; Content Overview
                </h1>
                <p className="text-sm text-[#526171] mt-1">
                  Manage articles, equipment catalogue, media assets, enquiries, and
                  business verification status.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewBlog}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs"
              >
                <PenSquare className="w-4 h-4" />
                <span>Create New Blog</span>
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#D8E0E8] p-5">
                <p className="text-xs font-mono text-[#526171]">PUBLISHED BLOGS</p>
                <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
                  {publishedBlogsCount}
                </p>
                <p className="text-xs text-[#526171] mt-1">
                  {draftBlogsCount} in draft
                </p>
              </div>
              <div className="bg-white border border-[#D8E0E8] p-5">
                <p className="text-xs font-mono text-[#526171]">EQUIPMENT LINES</p>
                <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
                  {publishedProductsCount}
                </p>
                <p className="text-xs text-[#526171] mt-1">
                  {draftProductsCount} draft leads pending
                </p>
              </div>
              <div className="bg-white border border-[#D8E0E8] p-5">
                <p className="text-xs font-mono text-[#526171]">QUOTE ENQUIRIES</p>
                <p className="font-display text-3xl font-bold text-[#F36B32] mt-1">
                  {enquiries.length}
                </p>
                <p className="text-xs text-[#526171] mt-1">
                  {newEnquiriesCount} unread / new
                </p>
              </div>
              <div className="bg-white border border-[#D8E0E8] p-5">
                <p className="text-xs font-mono text-[#526171]">MEDIA ASSETS</p>
                <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
                  {media.length}
                </p>
                <p className="text-xs text-[#526171] mt-1">Stored locally / cloud</p>
              </div>
            </div>

            {/* Pre-launch verification reminder */}
            <div className="bg-[#17283B] text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-[#F36B32]">
              <div className="space-y-1">
                <h2 className="font-display text-lg font-bold">
                  Owner Verification Checklist
                </h2>
                <p className="text-sm text-[#C8D4E2]">
                  {settings.addressLine && settings.phone
                    ? "Contact address and phone are configured. Review draft SKU leads, services, and project placeholders under Products & Verification."
                    : "Verified street address, phone, email, and unverified SKU/service leads are currently held out of public view. Update Website Settings and Verification tabs when confirmed."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTab("settings")}
                className="px-4 py-2.5 text-xs font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs shrink-0"
              >
                Configure Contact Details
              </button>
            </div>

            {/* Recent Enquiries */}
            <div className="bg-white border border-[#D8E0E8]">
              <div className="px-6 py-4 border-b border-[#D8E0E8] flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#101C2C]">
                  Recent Customer Enquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("enquiries")}
                  className="text-xs font-semibold text-[#F36B32]"
                >
                  Manage All
                </button>
              </div>
              {enquiries.length === 0 ? (
                <p className="p-6 text-sm text-[#526171]">
                  No enquiries submitted yet.
                </p>
              ) : (
                <div className="divide-y divide-[#D8E0E8]">
                  {enquiries.slice(0, 5).map((enq) => (
                    <div
                      key={enq.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-[#101C2C]">
                          {enq.name}{" "}
                          {enq.company ? `(${enq.company})` : ""} —{" "}
                          <span className="text-[#F36B32]">
                            {enq.productOrService || "General Enquiry"}
                          </span>
                        </p>
                        <p className="text-xs text-[#526171]">
                          {enq.phone} · {enq.email} · {enq.location || "Location N/A"}
                        </p>
                      </div>
                      <span className="font-mono text-xs px-2 py-0.5 bg-[#F2F5F7] border border-[#D8E0E8] self-start sm:self-center">
                        {enq.status.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ALL BLOGS TAB */}
        {tab === "blogs" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#101C2C]">
                  All Blog Articles
                </h1>
                <p className="text-sm text-[#526171]">
                  Publishing or unpublishing updates the public /blog route and
                  sitemap.xml automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={openNewBlog}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C2410C] text-white rounded-xs"
              >
                <PenSquare className="w-4 h-4" />
                <span>Create Blog</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex gap-2">
                {(["all", "published", "draft"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setBlogFilter(f)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-xs border ${
                      blogFilter === f
                        ? "bg-[#101C2C] text-white border-[#101C2C]"
                        : "bg-white text-[#202A35] border-[#CBD5E1]"
                    }`}
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={blogSearch}
                onChange={(e) => setBlogSearch(e.target.value)}
                placeholder="Filter articles by title or category..."
                className="flex-1 px-3.5 py-1.5 text-sm bg-white border border-[#CBD5E1] rounded-xs"
              />
            </div>

            <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
              {filteredBlogs.map((art) => (
                <div
                  key={art.id}
                  className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-xs ${
                          art.status === "published"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {art.status === "published" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {art.status.toUpperCase()}
                      </span>
                      <span className="text-xs font-semibold text-[#D93636]">
                        {art.categoryName}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#101C2C]">
                      {art.title}
                    </h2>
                    <p className="text-xs text-[#526171]">
                      /blog/{art.slug} · Updated{" "}
                      {new Date(art.updatedAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={`/blog/${art.slug}${art.status === "draft" ? "?preview=1" : ""}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] rounded-xs hover:border-[#101C2C]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openEditBlog(art)}
                      className="px-3 py-1.5 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => togglePublishBlog(art)}
                      className="px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] rounded-xs hover:bg-[#F2F5F7]"
                    >
                      {art.status === "published" ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBlog(art.id, art.title)}
                      aria-label={`Delete ${art.title}`}
                      className="p-1.5 text-[#D93636] hover:bg-red-50 rounded-xs"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CREATE / EDIT BLOG TAB */}
        {tab === "editor" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#101C2C]">
                  {blogForm.id ? "Edit Article" : "Create New Blog Article"}
                </h1>
                <p className="text-xs text-[#526171] mt-1">
                  {autosavedTime
                    ? `Local autosave recorded at ${autosavedTime}`
                    : "Changes autosave locally while typing."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={savingBlog}
                  onClick={() => submitBlog("draft", false)}
                  className="px-4 py-2 text-xs sm:text-sm font-semibold border border-[#101C2C] text-[#101C2C] bg-white rounded-xs"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  disabled={savingBlog}
                  onClick={() => submitBlog(blogForm.status, true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold border border-[#CBD5E1] bg-white text-[#101C2C] rounded-xs"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  disabled={savingBlog}
                  onClick={() => submitBlog("published", false)}
                  className="px-5 py-2 text-xs sm:text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs"
                >
                  {blogForm.id && blogForm.status === "published"
                    ? "Update Published"
                    : "Publish"}
                </button>
                {blogForm.id && blogForm.status === "published" && (
                  <button
                    type="button"
                    disabled={savingBlog}
                    onClick={() => submitBlog("draft", false)}
                    className="px-4 py-2 text-xs sm:text-sm font-medium border border-[#CBD5E1] bg-white rounded-xs"
                  >
                    Unpublish
                  </button>
                )}
                {blogForm.id && (
                  <button
                    type="button"
                    onClick={() => deleteBlog(blogForm.id!, blogForm.title)}
                    className="px-3 py-2 text-xs font-semibold text-[#D93636] border border-[#D93636]/30 bg-white rounded-xs"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            {recoverableDraft && (
              <div className="bg-amber-50 border border-amber-300 p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <span className="text-amber-900">
                  Recovered unsaved local draft:{" "}
                  <strong>{recoverableDraft.title || "Untitled Article"}</strong>
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setBlogForm(recoverableDraft);
                      setEditorRevision((revision) => revision + 1);
                      setRecoverableDraft(null);
                      showToast("Autosaved draft restored.");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Draft</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.removeItem(`${AUTOSAVE_KEY_PREFIX}new`);
                      setRecoverableDraft(null);
                    }}
                    className="px-3 py-1.5 text-xs text-[#526171]"
                  >
                    Discard
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Main Editor Column */}
              <div className="lg:col-span-8 space-y-5 bg-white border border-[#D8E0E8] p-6">
                <div>
                  <label
                    htmlFor="blog-title"
                    className="block text-xs font-semibold text-[#17283B] mb-1.5"
                  >
                    Article Title *
                  </label>
                  <input
                    id="blog-title"
                    type="text"
                    value={blogForm.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setBlogForm((prev) => ({
                        ...prev,
                        title,
                        slug: slugLocked ? prev.slug : toSlug(title),
                      }));
                    }}
                    placeholder="e.g. Dry Powder vs CO2 Fire Extinguishers for Industrial Plants"
                    className="w-full px-3.5 py-2.5 text-base font-medium border border-[#CBD5E1] rounded-xs focus:border-[#F36B32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="blog-slug"
                    className="block text-xs font-semibold text-[#17283B] mb-1.5"
                  >
                    URL Slug
                  </label>
                  <div className="flex items-center border border-[#CBD5E1] rounded-xs overflow-hidden">
                    <span className="px-3 py-2 text-xs font-mono bg-[#F2F5F7] text-[#526171] border-r border-[#CBD5E1]">
                      /blog/
                    </span>
                    <input
                      id="blog-slug"
                      type="text"
                      value={blogForm.slug}
                      onChange={(e) => {
                        setSlugLocked(true);
                        setBlogForm({ ...blogForm, slug: toSlug(e.target.value) });
                      }}
                      className="flex-1 px-3 py-2 text-sm font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="blog-excerpt"
                    className="block text-xs font-semibold text-[#17283B] mb-1.5"
                  >
                    Short Description / Excerpt
                  </label>
                  <textarea
                    id="blog-excerpt"
                    rows={2}
                    value={blogForm.excerpt}
                    onChange={(e) =>
                      setBlogForm({ ...blogForm, excerpt: e.target.value })
                    }
                    placeholder="Concise 1–2 sentence summary for blog listings and AI answer previews..."
                    className="w-full px-3.5 py-2 text-sm border border-[#CBD5E1] rounded-xs focus:border-[#F36B32] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="blog-rich-text-editor" className="block text-xs font-semibold text-[#17283B] mb-1.5">
                    Article Content (Rich Text)
                  </label>
                  <TipTapEditor
                    key={`${blogForm.id || "new"}-${editorRevision}`}
                    valueHtml={blogForm.contentHtml}
                    onChange={(html, json) =>
                      setBlogForm((prev) => ({
                        ...prev,
                        contentHtml: html,
                        contentJson: json,
                      }))
                    }
                    onUploadImage={async (file) => {
                      const uploaded = await uploadFile(file, "articles");
                      showToast("Inline image uploaded and inserted.");
                      return uploaded.url;
                    }}
                  />
                </div>
              </div>

              {/* Metadata & SEO Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                {/* Featured Image */}
                <div className="bg-white border border-[#D8E0E8] p-5 space-y-3">
                  <h2 className="font-display text-sm font-bold text-[#101C2C]">
                    Featured Image
                  </h2>
                  {blogForm.featuredImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={blogForm.featuredImage}
                      alt="Featured preview"
                      className="w-full aspect-[16/10] object-cover border border-[#D8E0E8]"
                    />
                  )}
                  <div className="flex gap-2">
                    <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#101C2C] text-white rounded-xs cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const uploaded = await uploadFile(file, "articles");
                            setBlogForm((prev) => ({
                              ...prev,
                              featuredImage: uploaded.url,
                              socialImage: prev.socialImage || uploaded.url,
                            }));
                            showToast("Featured image uploaded.");
                          } catch (err) {
                            showToast(
                              err instanceof Error ? err.message : "Upload failed",
                              true
                            );
                          }
                        }}
                      />
                    </label>
                  </div>
                  <select
                    value={blogForm.featuredImage}
                    onChange={(e) =>
                      setBlogForm({ ...blogForm, featuredImage: e.target.value })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-[#CBD5E1] rounded-xs bg-[#F8FAFC]"
                  >
                    <option value="">Choose from Media Library...</option>
                    {media.map((m) => (
                      <option key={m.id} value={m.url}>
                        {m.filename}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Categorization & Author */}
                <div className="bg-white border border-[#D8E0E8] p-5 space-y-3">
                  <h2 className="font-display text-sm font-bold text-[#101C2C]">
                    Category, Tags &amp; Author
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Category
                    </label>
                    <select
                      value={blogForm.categoryId}
                      onChange={(e) => {
                        const cat = categories.find((c) => c.id === e.target.value);
                        setBlogForm({
                          ...blogForm,
                          categoryId: e.target.value,
                          categoryName: cat?.name || blogForm.categoryName,
                        });
                      }}
                      className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={blogForm.tagsText}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, tagsText: e.target.value })
                      }
                      placeholder="IS 15683, CO2, Electrical"
                      className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Author
                    </label>
                    <input
                      type="text"
                      value={blogForm.authorName}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, authorName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Status
                      </label>
                      <select
                        value={blogForm.status}
                        onChange={(e) =>
                          setBlogForm({
                            ...blogForm,
                            status: e.target.value as "draft" | "published",
                          })
                        }
                        className="w-full px-2.5 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Publication Date
                      </label>
                      <input
                        type="datetime-local"
                        value={blogForm.publishedAt}
                        onChange={(e) =>
                          setBlogForm({ ...blogForm, publishedAt: e.target.value })
                        }
                        className="w-full px-2 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Article SEO Controls */}
                <div className="bg-white border border-[#D8E0E8] p-5 space-y-3">
                  <h2 className="font-display text-sm font-bold text-[#101C2C]">
                    SEO &amp; Social Metadata
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      SEO Title
                    </label>
                    <input
                      type="text"
                      value={blogForm.seoTitle}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, seoTitle: e.target.value })
                      }
                      placeholder="Defaults to article title"
                      className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Meta Description
                    </label>
                    <textarea
                      rows={2}
                      value={blogForm.metaDescription}
                      onChange={(e) =>
                        setBlogForm({
                          ...blogForm,
                          metaDescription: e.target.value,
                        })
                      }
                      placeholder="Defaults to short excerpt"
                      className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Social Sharing Image URL
                    </label>
                    <input
                      type="text"
                      value={blogForm.socialImage}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, socialImage: e.target.value })
                      }
                      placeholder="Defaults to featured image"
                      className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Canonical URL (optional)
                    </label>
                    <input
                      type="text"
                      value={blogForm.canonicalUrl}
                      onChange={(e) =>
                        setBlogForm({ ...blogForm, canonicalUrl: e.target.value })
                      }
                      placeholder="/blog/..."
                      className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {tab === "categories" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#101C2C]">
                Blog Categories
              </h1>
              <p className="text-sm text-[#526171]">
                Organize fire safety educational content by topic.
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!newCatName.trim()) return;
                const res = await fetch("/api/categories", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    name: newCatName,
                    description: newCatDesc,
                  }),
                });
                if (res.ok) {
                  setNewCatName("");
                  setNewCatDesc("");
                  await refreshAll();
                  showToast("Category created.");
                } else {
                  const data = await res.json();
                  showToast(data.error || "Unable to create category.", true);
                }
              }}
              className="bg-white border border-[#D8E0E8] p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-4">
                <label className="block text-xs font-semibold mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Clean Agent Systems"
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
              <div className="md:col-span-6">
                <label className="block text-xs font-semibold mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Optional category summary"
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full px-4 py-2 text-sm font-semibold bg-[#C2410C] text-white rounded-xs"
                >
                  Add Category
                </button>
              </div>
            </form>

            <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
              {categories.map((c) => (
                <div key={c.id} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-sm text-[#101C2C]">{c.name}</p>
                    <p className="text-xs text-[#526171]">
                      /{c.slug} {c.description ? `— ${c.description}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmation({
                        title: "Delete this category?",
                        description: `“${c.name}” will be removed. Articles in this category will remain available without a category assignment.`,
                        confirmLabel: "Delete category",
                        onConfirm: async () => {
                          const res = await fetch(`/api/categories?id=${c.id}`, {
                            method: "DELETE",
                          });
                          const data = await res.json();
                          if (!res.ok) throw new Error(data.error || "The category could not be deleted.");
                          await refreshAll();
                          showToast("Category deleted.");
                        },
                      });
                    }}
                    className="min-h-[44px] px-3 text-xs text-[#B91C1C] hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEDIA LIBRARY TAB */}
        {tab === "media" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#101C2C]">
                Media Library
              </h1>
              <p className="text-sm text-[#526171]">
                Upload verified product photos, certificate scans, and blog visuals.
              </p>
            </div>

            <div className="bg-white border border-[#D8E0E8] p-5 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-semibold mb-1">
                  Descriptive Alt Text
                </label>
                <input
                  type="text"
                  value={mediaAltText}
                  onChange={(e) => setMediaAltText(e.target.value)}
                  placeholder="e.g. BIS certified 4.5 kg CO2 extinguisher cylinder"
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
              <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C2410C] text-white rounded-xs cursor-pointer">
                <Upload className="w-4 h-4" />
                <span>{uploadingMedia ? "Uploading..." : "Upload File"}</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  disabled={uploadingMedia}
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setUploadingMedia(true);
                    try {
                      await uploadFile(file, "uploads", mediaAltText);
                      setMediaAltText("");
                      showToast("Media asset uploaded.");
                    } catch (err) {
                      showToast(
                        err instanceof Error ? err.message : "Upload failed",
                        true
                      );
                    } finally {
                      setUploadingMedia(false);
                      e.target.value = "";
                    }
                  }}
                />
              </label>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {media.map((m) => (
                <div
                  key={m.id}
                  className="bg-white border border-[#D8E0E8] overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] bg-[#F2F5F7] relative overflow-hidden">
                    {m.mimeType.startsWith("image/") ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.url}
                        alt={m.altText || m.filename}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#526171]">
                        PDF DOCUMENT
                      </div>
                    )}
                  </div>
                  <div className="p-3 space-y-2">
                    <p className="text-xs font-medium text-[#101C2C] truncate">
                      {m.filename}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(m.url);
                          showToast("Copied URL to clipboard.");
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#17283B] hover:text-[#F36B32]"
                      >
                        <Copy className="w-3 h-3" />
                        <span>Copy URL</span>
                      </button>
                      {m.folder !== "stock" && (
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmation({
                              title: "Delete this media file?",
                              description: `“${m.filename}” and its stored file will be permanently deleted. Content that still references this URL will no longer display it.`,
                              confirmLabel: "Delete media",
                              onConfirm: async () => {
                                const res = await fetch(`/api/media/upload?id=${m.id}`, {
                                  method: "DELETE",
                                });
                                const data = await res.json();
                                if (!res.ok) throw new Error(data.error || "The media file could not be deleted.");
                                setMedia((current) => current.filter((item) => item.id !== m.id));
                                showToast("Media file deleted.");
                              },
                            });
                          }}
                          className="min-h-[44px] px-2 text-[11px] text-[#B91C1C]"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === "products" && (
          <ProductManagerPanel
            products={products}
            media={media}
            onRefresh={refreshAll}
            onUploadFile={(file, folder) => uploadFile(file, folder)}
            onToast={showToast}
            onRequestConfirm={setConfirmation}
          />
        )}

        {/* ENQUIRIES TAB */}
        {tab === "enquiries" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#101C2C]">
                Customer Quote Enquiries
              </h1>
              <p className="text-sm text-[#526171]">
                Track incoming quotation requests from product pages and contact
                forms.
              </p>
            </div>

            <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
              {enquiries.length === 0 ? (
                <p className="p-6 text-sm text-[#526171]">
                  No enquiries recorded yet.
                </p>
              ) : (
                enquiries.map((enq) => (
                  <div key={enq.id} className="p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-lg font-bold text-[#101C2C]">
                          {enq.name} {enq.company ? `· ${enq.company}` : ""}
                        </h2>
                        <p className="text-xs text-[#526171]">
                          {enq.phone} · {enq.email} ·{" "}
                          {enq.location || "No location provided"} ·{" "}
                          {new Date(enq.createdAt).toLocaleString("en-IN")}
                        </p>
                      </div>
                      <select
                        value={enq.status}
                        onChange={async (e) => {
                          const status = e.target.value as EnquiryItem["status"];
                          await fetch("/api/enquiries", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: enq.id, status }),
                          });
                          await refreshAll();
                          showToast(`Enquiry marked ${status}.`);
                        }}
                        className="px-3 py-1.5 text-xs font-mono border border-[#CBD5E1] rounded-xs bg-[#F2F5F7]"
                      >
                        <option value="new">NEW</option>
                        <option value="reviewed">REVIEWED</option>
                        <option value="quoted">QUOTED</option>
                        <option value="archived">ARCHIVED</option>
                      </select>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs font-mono text-[#17283B]">
                      <span>
                        Interest: {enq.productOrService || "General"}
                      </span>
                      {enq.quantity && <span>Quantity: {enq.quantity}</span>}
                      <span>Source: {enq.sourcePage}</span>
                    </div>
                    <p className="text-sm text-[#202A35] bg-[#F2F5F7] p-3 border border-[#E2E8F0]">
                      {enq.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* VERIFICATION TAB */}
        {tab === "verification" && (
          <VerificationEntitiesPanel
            services={services}
            projects={projects}
            certifications={certifications}
            onRefresh={refreshAll}
            onToast={showToast}
          />
        )}

        {/* SEO SETTINGS TAB */}
        {tab === "seo" && (
          <WebsiteAndSeoSettingsPanel
            settings={settings}
            mode="seo"
            onSave={async (patch) => {
              const res = await fetch("/api/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(patch),
              });
              if (res.ok) {
                await refreshAll();
                showToast("SEO settings updated.");
              }
            }}
          />
        )}

        {/* WEBSITE SETTINGS TAB */}
        {tab === "settings" && (
          <WebsiteAndSeoSettingsPanel
            settings={settings}
            mode="website"
            onSave={async (patch) => {
              const res = await fetch("/api/settings", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(patch),
              });
              if (res.ok) {
                await refreshAll();
                showToast("Website settings updated across public pages.");
              }
            }}
          />
        )}
      </main>
    </div>
  );
}
