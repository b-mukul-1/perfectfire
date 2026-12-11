"use client";

import React, { useState } from "react";
import type {
  CertificationItem,
  ProjectItem,
  ServiceItem,
  SiteSettings,
} from "@/lib/types";
import { Save, CheckCircle2, Clock } from "lucide-react";

export function WebsiteAndSeoSettingsPanel({
  settings,
  mode,
  onSave,
}: {
  settings: SiteSettings;
  mode: "website" | "seo";
  onSave: (patch: Partial<SiteSettings>) => Promise<void>;
}) {
  const [form, setForm] = useState(settings);
  const [serviceAreasText, setServiceAreasText] = useState(
    settings.serviceAreas.join(", ")
  );
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        ...form,
        serviceAreas: serviceAreasText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#D8E0E8] p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="font-display text-2xl font-bold text-[#101C2C]">
          {mode === "seo" ? "SEO & Search Verification Settings" : "Website & Contact Settings"}
        </h2>
        <p className="text-sm text-[#526171] mt-1">
          {mode === "seo"
            ? "Configure default meta titles, descriptions, OpenGraph defaults, and Search Console verification tokens."
            : "Only fill in verified business address, phone numbers, email, and confirmed service areas."}
        </p>
      </div>

      {mode === "website" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Tagline</label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Verified Street Address
              </label>
              <input
                type="text"
                value={form.addressLine}
                onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
                placeholder="Leave blank until owner verifies address"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">State</label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">PIN Code</label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Verified Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 ..."
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Verified Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="info@..."
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Business Hours</label>
              <input
                type="text"
                value={form.businessHours}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
                placeholder="e.g. Mon–Sat, 9:30 AM – 6:30 PM"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Confirmed Service Areas (comma-separated)
              </label>
              <input
                type="text"
                value={serviceAreasText}
                onChange={(e) => setServiceAreasText(e.target.value)}
                placeholder="e.g. West Delhi, Delhi NCR"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">About Summary</label>
            <textarea
              rows={3}
              value={form.aboutSummary}
              onChange={(e) => setForm({ ...form, aboutSummary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">
              Default SEO Title
            </label>
            <input
              type="text"
              value={form.seoDefaultTitle}
              onChange={(e) =>
                setForm({ ...form, seoDefaultTitle: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Default Meta Description
            </label>
            <textarea
              rows={3}
              value={form.seoDefaultDescription}
              onChange={(e) =>
                setForm({ ...form, seoDefaultDescription: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">
              Default Social / OG Image Path
            </label>
            <input
              type="text"
              value={form.ogDefaultImage}
              onChange={(e) =>
                setForm({ ...form, ogDefaultImage: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Google Search Console Verification Token
              </label>
              <input
                type="text"
                value={form.googleSiteVerification}
                onChange={(e) =>
                  setForm({ ...form, googleSiteVerification: e.target.value })
                }
                placeholder="google-site-verification content token"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Bing Webmaster Tools Verification Token
              </label>
              <input
                type="text"
                value={form.bingSiteVerification}
                onChange={(e) =>
                  setForm({ ...form, bingSiteVerification: e.target.value })
                }
                placeholder="msvalidate.01 content token"
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
              />
            </div>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? "Saving..." : "Save Settings"}</span>
      </button>
    </form>
  );
}

export function VerificationEntitiesPanel({
  services,
  projects,
  certifications,
  onRefresh,
  onToast,
}: {
  services: ServiceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  onRefresh: () => Promise<void>;
  onToast: (msg: string, isError?: boolean) => void;
}) {
  async function toggleEntity(
    type: "service" | "project" | "certification",
    item: ServiceItem | ProjectItem | CertificationItem
  ) {
    const nextStatus = item.status === "published" ? "draft" : "published";
    const res = await fetch("/api/cms-entities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        data: { ...item, status: nextStatus },
      }),
    });
    if (res.ok) {
      onToast(`Updated status to ${nextStatus}.`);
      await onRefresh();
    } else {
      onToast("Update failed.", true);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#101C2C]">
          Services, Projects &amp; Authorizations Verification
        </h2>
        <p className="text-sm text-[#526171] mt-1">
          Unverified items remain in Draft status so they never appear on the public
          website until you confirm them.
        </p>
      </div>

      {/* Services */}
      <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
        <div className="px-5 py-3 bg-[#F2F5F7] font-display font-bold text-sm text-[#101C2C]">
          Services
        </div>
        {services.map((s) => (
          <div key={s.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm text-[#101C2C]">{s.title}</p>
              <p className="text-xs text-[#526171]">{s.shortDescription}</p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 ${
                  s.status === "published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {s.status === "published" ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <Clock className="w-3 h-3" />
                )}
                {s.status.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => toggleEntity("service", s)}
                className="px-3 py-1.5 text-xs font-semibold border border-[#CBD5E1] rounded-xs hover:bg-[#F2F5F7]"
              >
                {s.status === "published" ? "Unpublish" : "Confirm & Publish"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
        <div className="px-5 py-3 bg-[#F2F5F7] font-display font-bold text-sm text-[#101C2C]">
          Projects &amp; Case Studies
        </div>
        {projects.map((p) => (
          <div key={p.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm text-[#101C2C]">{p.title}</p>
              <p className="text-xs text-[#526171]">
                {p.facilityType} · {p.location}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 ${
                  p.status === "published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {p.status.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => toggleEntity("project", p)}
                className="px-3 py-1.5 text-xs font-semibold border border-[#CBD5E1] rounded-xs hover:bg-[#F2F5F7]"
              >
                {p.status === "published" ? "Unpublish" : "Publish"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
        <div className="px-5 py-3 bg-[#F2F5F7] font-display font-bold text-sm text-[#101C2C]">
          Standards &amp; Authorizations
        </div>
        {certifications.map((c) => (
          <div key={c.id} className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-sm text-[#101C2C]">{c.title}</p>
              <p className="text-xs text-[#526171]">
                {c.standardCode} · {c.issuingBody}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span
                className={`text-[11px] font-mono px-2 py-0.5 ${
                  c.status === "published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-800"
                }`}
              >
                {c.status.toUpperCase()}
              </span>
              <button
                type="button"
                onClick={() => toggleEntity("certification", c)}
                className="px-3 py-1.5 text-xs font-semibold border border-[#CBD5E1] rounded-xs hover:bg-[#F2F5F7]"
              >
                {c.status === "published" ? "Unpublish" : "Publish"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
