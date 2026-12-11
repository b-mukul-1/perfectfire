"use client";

import React, { useState } from "react";
import type { MediaItem, Product, ProductSpec } from "@/lib/types";
import { Plus, Trash2, Upload, Eye, CheckCircle2, Clock } from "lucide-react";
import type { ConfirmationOptions } from "./ConfirmDialog";

interface ProductManagerPanelProps {
  products: Product[];
  media: MediaItem[];
  onRefresh: () => Promise<void>;
  onUploadFile: (file: File, folder?: string) => Promise<MediaItem>;
  onToast: (msg: string, isError?: boolean) => void;
  onRequestConfirm: (options: ConfirmationOptions) => void;
}

const EMPTY_PRODUCT = {
  id: undefined as string | undefined,
  name: "",
  slug: "",
  category: "CO2 Fire Extinguishers",
  shortDescription: "",
  description: "",
  productType: "",
  capacity: "",
  material: "",
  extinguishingAgent: "",
  fireClassesText: "Class B, Electrical",
  standardsText: "IS 15683:2018, IS 2190:2024",
  certificationsNote: "",
  usageInfo: "",
  primaryImage: "",
  specs: [{ label: "Extinguishing Medium", value: "" }] as ProductSpec[],
  status: "draft" as "draft" | "published",
  verificationStatus: "pending_verification" as "verified" | "pending_verification",
  seoTitle: "",
  seoDescription: "",
  sortOrder: 0,
};

export function ProductManagerPanel({
  products,
  media,
  onRefresh,
  onUploadFile,
  onToast,
  onRequestConfirm,
}: ProductManagerPanelProps) {
  const [editing, setEditing] = useState<typeof EMPTY_PRODUCT | null>(null);
  const [saving, setSaving] = useState(false);

  function startEdit(p: Product) {
    setEditing({
      id: p.id,
      name: p.name,
      slug: p.slug,
      category: p.category,
      shortDescription: p.shortDescription,
      description: p.description,
      productType: p.productType,
      capacity: p.capacity,
      material: p.material,
      extinguishingAgent: p.extinguishingAgent,
      fireClassesText: p.fireClasses.join(", "),
      standardsText: p.applicableStandards.join(", "),
      certificationsNote: p.certificationsNote,
      usageInfo: p.usageInfo,
      primaryImage: p.primaryImage,
      specs: p.specs.length > 0 ? p.specs : [{ label: "Standard", value: "IS 15683:2018" }],
      status: p.status,
      verificationStatus: p.verificationStatus,
      seoTitle: p.seoTitle,
      seoDescription: p.seoDescription,
      sortOrder: p.sortOrder,
    });
  }

  async function saveProduct(overrideStatus?: "draft" | "published") {
    if (!editing) return;
    if (!editing.name.trim() || !editing.shortDescription.trim()) {
      onToast("Product name and short description are required.", true);
      return;
    }
    setSaving(true);
    try {
      const payload = {
        id: editing.id,
        name: editing.name,
        slug: editing.slug,
        category: editing.category,
        shortDescription: editing.shortDescription,
        description: editing.description || editing.shortDescription,
        productType: editing.productType,
        capacity: editing.capacity,
        material: editing.material,
        extinguishingAgent: editing.extinguishingAgent,
        fireClasses: editing.fireClassesText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        applicableStandards: editing.standardsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        specs: editing.specs.filter((s) => s.label.trim() && s.value.trim()),
        certificationsNote: editing.certificationsNote,
        usageInfo: editing.usageInfo,
        primaryImage: editing.primaryImage,
        galleryImages: editing.primaryImage ? [editing.primaryImage] : [],
        status: overrideStatus || editing.status,
        verificationStatus: editing.verificationStatus,
        seoTitle: editing.seoTitle,
        seoDescription: editing.seoDescription,
        sortOrder: Number(editing.sortOrder || 0),
      };

      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        onToast(data.error || "Failed to save product.", true);
        return;
      }
      onToast(
        `Product "${data.product.name}" saved (${data.product.status}).`
      );
      setEditing(null);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(p: Product) {
    const next = p.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) {
      onToast(`Product moved to ${next}.`);
      await onRefresh();
    }
  }

  function removeProduct(p: Product) {
    onRequestConfirm({
      title: "Delete this product?",
      description: `“${p.name}” will be permanently removed from the catalogue. This cannot be undone.`,
      confirmLabel: "Delete product",
      onConfirm: async () => {
        const res = await fetch(`/api/products/${p.id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "The product could not be deleted.");
        onToast("Product deleted.");
        await onRefresh();
      },
    });
  }

  if (editing) {
    return (
      <div className="bg-white border border-[#D8E0E8] p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D8E0E8]">
          <h2 className="font-display text-xl font-bold text-[#101C2C]">
            {editing.id ? "Edit Product" : "Add New Product"}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-sm text-[#526171] hover:text-[#101C2C]"
          >
            Cancel &amp; Return
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Product Name *</label>
            <input
              type="text"
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">URL Slug</label>
            <input
              type="text"
              value={editing.slug}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              placeholder="auto-generated-from-name"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Category *</label>
            <input
              type="text"
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Product Type</label>
            <input
              type="text"
              value={editing.productType}
              onChange={(e) => setEditing({ ...editing, productType: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Capacity</label>
            <input
              type="text"
              value={editing.capacity}
              onChange={(e) => setEditing({ ...editing, capacity: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Material</label>
            <input
              type="text"
              value={editing.material}
              onChange={(e) => setEditing({ ...editing, material: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Extinguishing Agent
            </label>
            <input
              type="text"
              value={editing.extinguishingAgent}
              onChange={(e) =>
                setEditing({ ...editing, extinguishingAgent: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Fire Classes (comma-separated)
            </label>
            <input
              type="text"
              value={editing.fireClassesText}
              onChange={(e) =>
                setEditing({ ...editing, fireClassesText: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">
            Short Description *
          </label>
          <textarea
            rows={2}
            value={editing.shortDescription}
            onChange={(e) =>
              setEditing({ ...editing, shortDescription: e.target.value })
            }
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Full Description</label>
          <textarea
            rows={4}
            value={editing.description}
            onChange={(e) =>
              setEditing({ ...editing, description: e.target.value })
            }
            className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">
              Product Image URL / Upload
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={editing.primaryImage}
                onChange={(e) =>
                  setEditing({ ...editing, primaryImage: e.target.value })
                }
                placeholder="/images/..."
                className="flex-1 px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
              <label className="px-3 py-2 text-xs font-semibold bg-[#101C2C] text-white rounded-xs cursor-pointer inline-flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    try {
                      const uploaded = await onUploadFile(file, "products");
                      setEditing({ ...editing, primaryImage: uploaded.url });
                      onToast("Product image uploaded.");
                    } catch (err) {
                      onToast(
                        err instanceof Error ? err.message : "Upload failed",
                        true
                      );
                    }
                  }}
                />
              </label>
            </div>
            {media.length > 0 && (
              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) {
                    setEditing({ ...editing, primaryImage: e.target.value });
                  }
                }}
                className="mt-2 w-full px-2.5 py-1.5 text-xs border border-[#CBD5E1] rounded-xs bg-[#F8FAFC]"
              >
                <option value="">Or select from Media Library...</option>
                {media.map((m) => (
                  <option key={m.id} value={m.url}>
                    {m.filename}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Verification Status
              </label>
              <select
                value={editing.verificationStatus}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    verificationStatus: e.target.value as
                      | "verified"
                      | "pending_verification",
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              >
                <option value="verified">Verified</option>
                <option value="pending_verification">Pending Verification</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Standards (comma-separated)
              </label>
              <input
                type="text"
                value={editing.standardsText}
                onChange={(e) =>
                  setEditing({ ...editing, standardsText: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
          </div>
        </div>

        {/* Technical Specs Rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold">Technical Specifications</label>
            <button
              type="button"
              onClick={() =>
                setEditing({
                  ...editing,
                  specs: [...editing.specs, { label: "", value: "" }],
                })
              }
              className="text-xs font-semibold text-[#F36B32]"
            >
              + Add Spec Row
            </button>
          </div>
          {editing.specs.map((spec, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2">
              <input
                type="text"
                value={spec.label}
                placeholder="Spec Label"
                onChange={(e) => {
                  const next = [...editing.specs];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setEditing({ ...editing, specs: next });
                }}
                className="col-span-5 px-3 py-1.5 text-sm border border-[#CBD5E1] rounded-xs"
              />
              <input
                type="text"
                value={spec.value}
                placeholder="Spec Value"
                onChange={(e) => {
                  const next = [...editing.specs];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setEditing({ ...editing, specs: next });
                }}
                className="col-span-6 px-3 py-1.5 text-sm border border-[#CBD5E1] rounded-xs"
              />
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    specs: editing.specs.filter((_, i) => i !== idx),
                  })
                }
                className="col-span-1 text-[#D93636] text-xs"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-[#D8E0E8]">
          <button
            type="button"
            disabled={saving}
            onClick={() => saveProduct("draft")}
            className="px-5 py-2.5 text-sm font-semibold border border-[#101C2C] text-[#101C2C] rounded-xs"
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => saveProduct("published")}
            className="px-6 py-2.5 text-sm font-semibold bg-[#C2410C] text-white rounded-xs"
          >
            Publish Product
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#101C2C]">
            Product Catalogue Manager
          </h2>
          <p className="text-sm text-[#526171]">
            Manage equipment lines, specifications, and pending verification drafts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_PRODUCT })}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
        {products.map((p) => (
          <div
            key={p.id}
            className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-xs ${
                    p.status === "published"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {p.status === "published" ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Clock className="w-3 h-3" />
                  )}
                  {p.status.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-[#526171]">
                  {p.verificationStatus === "verified"
                    ? "Verified"
                    : "Pending Owner Verification"}
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#101C2C]">
                {p.name}
              </h3>
              <p className="text-xs text-[#526171]">
                /products/{p.slug} · {p.category}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {p.status === "published" && (
                <a
                  href={`/products/${p.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] rounded-xs hover:border-[#101C2C]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View
                </a>
              )}
              <button
                type="button"
                onClick={() => startEdit(p)}
                className="px-3 py-1.5 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => toggleStatus(p)}
                className="px-3 py-1.5 text-xs font-medium border border-[#CBD5E1] rounded-xs hover:bg-[#F2F5F7]"
              >
                {p.status === "published" ? "Unpublish" : "Publish"}
              </button>
              <button
                type="button"
                onClick={() => removeProduct(p)}
                aria-label={`Delete ${p.name}`}
                className="p-1.5 text-[#D93636] hover:bg-red-50 rounded-xs"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
