"use client";

import React, { useMemo, useState } from "react";
import type {
  Category,
  ContentPlanItem,
  ContentPlanStatus,
  Product,
  SearchIntent,
} from "@/lib/types";
import { Plus, Trash2, PenSquare, Layers } from "lucide-react";
import { ConfirmDialog, type ConfirmationOptions } from "./ConfirmDialog";

const CLUSTERS = [
  "Cluster A — Fire Extinguishers",
  "Cluster B — Commercial Fire Safety",
  "Cluster C — Industrial Fire Safety",
  "Cluster D — India-Specific Fire Safety",
];

const STATUS_FLOW: ContentPlanStatus[] = [
  "idea",
  "research",
  "draft",
  "review",
  "published",
];

const STATUS_STYLE: Record<ContentPlanStatus, string> = {
  idea: "bg-slate-100 text-slate-700 border-slate-300",
  research: "bg-sky-50 text-sky-800 border-sky-200",
  draft: "bg-amber-50 text-amber-800 border-amber-200",
  review: "bg-purple-50 text-purple-800 border-purple-200",
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

interface ContentPlannerPanelProps {
  plans: ContentPlanItem[];
  categories: Category[];
  products: Product[];
  onRefresh: () => Promise<void>;
  onOpenInEditor: (plan: ContentPlanItem) => void;
  onToast: (msg: string, error?: boolean) => void;
}

const EMPTY_PLAN = {
  id: undefined as string | undefined,
  topic: "",
  clusterName: CLUSTERS[0],
  primaryKeyword: "",
  secondaryKeywordsText: "",
  searchIntent: "Informational" as SearchIntent,
  categoryName: "Fire Extinguisher Guide",
  status: "idea" as ContentPlanStatus,
  assignedAuthor: "Perfect Fire Engineers Editorial Desk",
  technicalReviewer: "Technical Fire Safety Reviewer",
  targetPublishDate: "",
  seoTitle: "",
  metaDescription: "",
  linkedArticleId: null as string | null,
  linkedProductSlug: "",
  notes: "",
};

export function ContentPlannerPanel({
  plans,
  categories,
  products,
  onRefresh,
  onOpenInEditor,
  onToast,
}: ContentPlannerPanelProps) {
  const [filterStatus, setFilterStatus] = useState<"all" | ContentPlanStatus>("all");
  const [filterCluster, setFilterCluster] = useState("all");
  const [editing, setEditing] = useState<typeof EMPTY_PLAN | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationOptions | null>(null);
  const [confirmationBusy, setConfirmationBusy] = useState(false);

  const filtered = useMemo(() => {
    return plans.filter((p) => {
      const stOk = filterStatus === "all" || p.status === filterStatus;
      const clOk = filterCluster === "all" || p.clusterName === filterCluster;
      return stOk && clOk;
    });
  }, [plans, filterStatus, filterCluster]);

  function startEdit(p: ContentPlanItem) {
    setEditing({
      id: p.id,
      topic: p.topic,
      clusterName: p.clusterName,
      primaryKeyword: p.primaryKeyword,
      secondaryKeywordsText: p.secondaryKeywords.join(", "),
      searchIntent: p.searchIntent,
      categoryName: p.categoryName,
      status: p.status,
      assignedAuthor: p.assignedAuthor,
      technicalReviewer: p.technicalReviewer,
      targetPublishDate: p.targetPublishDate,
      seoTitle: p.seoTitle,
      metaDescription: p.metaDescription,
      linkedArticleId: p.linkedArticleId,
      linkedProductSlug: p.linkedProductSlug,
      notes: p.notes,
    });
  }

  async function savePlan(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !editing.topic.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/content-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editing.id,
          topic: editing.topic,
          clusterName: editing.clusterName,
          primaryKeyword: editing.primaryKeyword,
          secondaryKeywords: editing.secondaryKeywordsText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          searchIntent: editing.searchIntent,
          categoryName: editing.categoryName,
          status: editing.status,
          assignedAuthor: editing.assignedAuthor,
          technicalReviewer: editing.technicalReviewer,
          targetPublishDate: editing.targetPublishDate,
          seoTitle: editing.seoTitle,
          metaDescription: editing.metaDescription,
          linkedArticleId: editing.linkedArticleId,
          linkedProductSlug: editing.linkedProductSlug,
          notes: editing.notes,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        onToast(d.error || "Failed to save plan.", true);
        return;
      }
      onToast("Content plan saved.");
      setEditing(null);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  async function changePlanStatus(plan: ContentPlanItem, nextStatus: ContentPlanStatus) {
    const res = await fetch("/api/content-plans", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...plan, status: nextStatus }),
    });
    if (res.ok) {
      onToast(`Moved "${plan.topic}" to ${nextStatus.toUpperCase()}.`);
      await onRefresh();
    }
  }

  function removePlan(plan: ContentPlanItem) {
    setConfirmation({
      title: "Delete this planned topic?",
      description: `“${plan.topic}” will be permanently removed from the content planner.`,
      confirmLabel: "Delete topic",
      onConfirm: async () => {
        const res = await fetch(`/api/content-plans?id=${plan.id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "The planned topic could not be deleted.");
        onToast("Content plan deleted.");
        await onRefresh();
      },
    });
  }

  async function runConfirmation() {
    if (!confirmation) return;
    setConfirmationBusy(true);
    try {
      await confirmation.onConfirm();
      setConfirmation(null);
    } catch (error) {
      onToast(error instanceof Error ? error.message : "The action failed.", true);
    } finally {
      setConfirmationBusy(false);
    }
  }

  const confirmationDialog = confirmation ? (
    <ConfirmDialog
      {...confirmation}
      busy={confirmationBusy}
      onConfirm={runConfirmation}
      onClose={() => {
        if (!confirmationBusy) setConfirmation(null);
      }}
    />
  ) : null;

  if (editing) {
    return (
      <form
        onSubmit={savePlan}
        className="bg-white border border-[#D8E0E8] p-6 space-y-5"
      >
        {confirmationDialog}
        <div className="flex items-center justify-between pb-3 border-b border-[#D8E0E8]">
          <h2 className="font-display text-xl font-bold text-[#101C2C]">
            {editing.id ? "Edit SEO Content Plan" : "Add SEO Content Topic"}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-sm text-[#526171] hover:text-[#101C2C]"
          >
            Cancel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Proposed Article Topic *
            </label>
            <input
              type="text"
              required
              value={editing.topic}
              onChange={(e) => setEditing({ ...editing, topic: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Topic Cluster
            </label>
            <select
              value={editing.clusterName}
              onChange={(e) =>
                setEditing({ ...editing, clusterName: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            >
              {CLUSTERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Content Category
            </label>
            <select
              value={editing.categoryName}
              onChange={(e) =>
                setEditing({ ...editing, categoryName: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Primary Target Keyword
            </label>
            <input
              type="text"
              value={editing.primaryKeyword}
              onChange={(e) =>
                setEditing({ ...editing, primaryKeyword: e.target.value })
              }
              placeholder="e.g. CO2 fire extinguisher for server room"
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Search Intent
            </label>
            <select
              value={editing.searchIntent}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  searchIntent: e.target.value as SearchIntent,
                })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            >
              <option value="Informational">Informational</option>
              <option value="Commercial">Commercial</option>
              <option value="Transactional">Transactional</option>
              <option value="Local">Local</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Secondary &amp; Long-Tail Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={editing.secondaryKeywordsText}
              onChange={(e) =>
                setEditing({ ...editing, secondaryKeywordsText: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Workflow Status
            </label>
            <select
              value={editing.status}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  status: e.target.value as ContentPlanStatus,
                })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            >
              {STATUS_FLOW.map((st) => (
                <option key={st} value={st}>
                  {st.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Target Publication Date
            </label>
            <input
              type="date"
              value={editing.targetPublishDate}
              onChange={(e) =>
                setEditing({ ...editing, targetPublishDate: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Assigned Author
            </label>
            <input
              type="text"
              value={editing.assignedAuthor}
              onChange={(e) =>
                setEditing({ ...editing, assignedAuthor: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Technical Reviewer
            </label>
            <input
              type="text"
              value={editing.technicalReviewer}
              onChange={(e) =>
                setEditing({ ...editing, technicalReviewer: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">
              Target Product Link
            </label>
            <select
              value={editing.linkedProductSlug}
              onChange={(e) =>
                setEditing({ ...editing, linkedProductSlug: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            >
              <option value="">None / General</option>
              {products.map((p) => (
                <option key={p.id} value={p.slug}>
                  /products/{p.slug}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">SEO Title</label>
            <input
              type="text"
              value={editing.seoTitle}
              onChange={(e) =>
                setEditing({ ...editing, seoTitle: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Meta Description
            </label>
            <textarea
              rows={2}
              value={editing.metaDescription}
              onChange={(e) =>
                setEditing({ ...editing, metaDescription: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold mb-1">
              Research &amp; Verification Notes
            </label>
            <textarea
              rows={2}
              value={editing.notes}
              onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded-xs"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-3 border-t border-[#D8E0E8]">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 text-sm font-semibold bg-[#C2410C] text-white rounded-xs"
          >
            {saving ? "Saving..." : "Save Content Plan"}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      {confirmationDialog}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101C2C]">
            SEO Content Planner
          </h1>
          <p className="text-sm text-[#526171]">
            Manage topic clusters, target keywords, search intent, technical
            reviewers, and Idea → Research → Draft → Review → Published pipeline.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_PLAN })}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C2410C] hover:bg-[#9A3412] text-white rounded-xs"
        >
          <Plus className="w-4 h-4" />
          <span>Add Planned Topic</span>
        </button>
      </div>

      {/* Stage summary pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {STATUS_FLOW.map((st) => {
          const count = plans.filter((p) => p.status === st).length;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(filterStatus === st ? "all" : st)}
              className={`p-3.5 text-left border transition-colors ${
                filterStatus === st
                  ? "bg-[#101C2C] text-white border-[#101C2C]"
                  : "bg-white text-[#101C2C] border-[#D8E0E8] hover:border-[#F36B32]"
              }`}
            >
              <p className="text-[11px] font-mono opacity-75">{st.toUpperCase()}</p>
              <p className="font-display text-2xl font-bold mt-0.5">{count}</p>
            </button>
          );
        })}
      </div>

      {/* Cluster filter */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#526171] mr-1">
          <Layers className="w-3.5 h-3.5 text-[#F36B32]" />
          Cluster:
        </span>
        <button
          type="button"
          onClick={() => setFilterCluster("all")}
          className={`px-3 py-1.5 text-xs font-medium border rounded-xs ${
            filterCluster === "all"
              ? "bg-[#101C2C] text-white border-[#101C2C]"
              : "bg-white border-[#CBD5E1]"
          }`}
        >
          All ({plans.length})
        </button>
        {CLUSTERS.map((cl) => (
          <button
            key={cl}
            type="button"
            onClick={() => setFilterCluster(cl)}
            className={`px-3 py-1.5 text-xs font-medium border rounded-xs ${
              filterCluster === cl
                ? "bg-[#101C2C] text-white border-[#101C2C]"
                : "bg-white border-[#CBD5E1]"
            }`}
          >
            {cl.split("—")[0].trim()}
          </button>
        ))}
      </div>

      {/* Plans list */}
      <div className="bg-white border border-[#D8E0E8] divide-y divide-[#D8E0E8]">
        {filtered.map((plan) => (
          <div
            key={plan.id}
            className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 border rounded-xs ${
                    STATUS_STYLE[plan.status]
                  }`}
                >
                  {plan.status.toUpperCase()}
                </span>
                <span className="text-xs font-mono text-[#F36B32]">
                  {plan.clusterName}
                </span>
                <span className="text-xs font-mono px-2 py-0.5 bg-[#F2F5F7] border border-[#D8E0E8]">
                  {plan.searchIntent}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[#101C2C]">
                {plan.topic}
              </h3>

              <p className="text-xs text-[#202A35]">
                <strong>Primary Keyword:</strong>{" "}
                <span className="font-mono">{plan.primaryKeyword || "—"}</span>
                {plan.linkedProductSlug && (
                  <>
                    {" · "}
                    <strong>Target Product:</strong>{" "}
                    <span className="font-mono">/products/{plan.linkedProductSlug}</span>
                  </>
                )}
              </p>

              <p className="text-xs text-[#526171]">
                Author: {plan.assignedAuthor || "Unassigned"} · Reviewer:{" "}
                {plan.technicalReviewer || "Pending"}
                {plan.targetPublishDate ? ` · Target: ${plan.targetPublishDate}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                value={plan.status}
                aria-label={`Change status for ${plan.topic}`}
                onChange={(e) =>
                  changePlanStatus(plan, e.target.value as ContentPlanStatus)
                }
                className="px-2.5 py-1.5 text-xs font-mono border border-[#CBD5E1] rounded-xs bg-[#F2F5F7]"
              >
                {STATUS_FLOW.map((st) => (
                  <option key={st} value={st}>
                    {st.toUpperCase()}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => onOpenInEditor(plan)}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#C2410C] text-white rounded-xs"
              >
                <PenSquare className="w-3.5 h-3.5" />
                <span>{plan.linkedArticleId ? "Open Article" : "Draft in Editor"}</span>
              </button>

              <button
                type="button"
                onClick={() => startEdit(plan)}
                className="px-3 py-1.5 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => removePlan(plan)}
                aria-label={`Delete ${plan.topic}`}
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
