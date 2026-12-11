"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Send,
  X,
} from "lucide-react";
import type { EnquiryItem, SiteSettings } from "@/lib/types";

type Status = EnquiryItem["status"];
type Channel = "whatsapp" | "email";

const STATUS_LABELS: Record<Status, string> = {
  new: "New",
  reviewed: "Replied",
  quoted: "Quoted",
  archived: "Archived",
};

const STATUS_STYLES: Record<Status, string> = {
  new: "bg-[#FFF1E8] text-[#B83B08] border-[#FDBA8C]",
  reviewed: "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
  quoted: "bg-[#ECFDF3] text-[#15803D] border-[#A7E3BD]",
  archived: "bg-[#F2F5F7] text-[#526171] border-[#D8E0E8]",
};

/** Normalise an Indian phone number for wa.me (country code, digits only). */
export function toWhatsAppNumber(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  return digits;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

interface Template {
  id: string;
  label: string;
  build: (e: EnquiryItem, s: SiteSettings) => string;
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

function signOff(s: SiteSettings) {
  return ["Regards,", s.companyName, s.phone].filter(Boolean).join("\n");
}

function interest(e: EnquiryItem) {
  return e.productOrService || "fire safety equipment";
}

const TEMPLATES: Template[] = [
  {
    id: "ack",
    label: "Thank you",
    build: (e, s) =>
      `Hello ${firstName(e.name)},\n\nThank you for your enquiry about ${interest(e)}${
        e.quantity ? ` (quantity: ${e.quantity})` : ""
      }. We have received your requirement and will share the details and quotation shortly.\n\n${signOff(s)}`,
  },
  {
    id: "details",
    label: "Ask for details",
    build: (e, s) =>
      `Hello ${firstName(e.name)},\n\nThank you for contacting ${s.companyName}. To prepare an accurate quotation for ${interest(
        e
      )}, could you please share:\n\n- Type of premises (office, warehouse, factory, etc.)\n- Approximate area or number of floors\n- Quantity required\n- Delivery location\n\n${signOff(s)}`,
  },
  {
    id: "quote",
    label: "Send quotation",
    build: (e, s) =>
      `Hello ${firstName(e.name)},\n\nAs requested, here is our quotation for ${interest(e)}${
        e.quantity ? ` (quantity: ${e.quantity})` : ""
      }:\n\n[Add items, prices and delivery time here]\n\nPlease let us know if you would like to go ahead or need any changes.\n\n${signOff(s)}`,
  },
  {
    id: "blank",
    label: "Blank",
    build: (e, s) => `Hello ${firstName(e.name)},\n\n\n\n${signOff(s)}`,
  },
];

function defaultSubject(e: EnquiryItem, s: SiteSettings) {
  return `Re: Your enquiry for ${interest(e)} | ${s.companyName}`;
}

function csvCell(value: string) {
  return `"${value.replace(/"/g, '""')}"`;
}

function downloadCsv(rows: EnquiryItem[]) {
  const header = ["Date", "Status", "Name", "Company", "Phone", "Email", "Location", "Product", "Quantity", "Message", "Source page"];
  const lines = rows.map((e) =>
    [
      new Date(e.createdAt).toLocaleString("en-IN"),
      STATUS_LABELS[e.status],
      e.name,
      e.company,
      e.phone,
      e.email,
      e.location,
      e.productOrService,
      e.quantity,
      e.message,
      e.sourcePage,
    ]
      .map((v) => csvCell(String(v ?? "")))
      .join(",")
  );
  // BOM so Excel opens UTF-8 correctly
  const blob = new Blob(["﻿" + [header.join(","), ...lines].join("\r\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

interface EnquiriesPanelProps {
  enquiries: EnquiryItem[];
  settings: SiteSettings;
  onStatusChange: (id: string, status: Status, silent?: boolean) => Promise<void>;
  onToast: (message: string) => void;
}

export function EnquiriesPanel({ enquiries, settings, onStatusChange, onToast }: EnquiriesPanelProps) {
  const [filter, setFilter] = useState<Status | "all">("all");
  const [query, setQuery] = useState("");
  const [composer, setComposer] = useState<{ id: string; channel: Channel } | null>(null);
  const [templateId, setTemplateId] = useState("ack");
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const c: Record<Status | "all", number> = { all: enquiries.length, new: 0, reviewed: 0, quoted: 0, archived: 0 };
    for (const e of enquiries) c[e.status] += 1;
    return c;
  }, [enquiries]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((e) => {
      if (filter !== "all" && e.status !== filter) return false;
      if (!q) return true;
      return [e.name, e.company, e.phone, e.email, e.location, e.productOrService, e.message]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [enquiries, filter, query]);

  const openComposer = (enq: EnquiryItem, channel: Channel) => {
    if (composer?.id === enq.id && composer.channel === channel) {
      setComposer(null);
      return;
    }
    const tpl = TEMPLATES[0];
    setTemplateId(tpl.id);
    setMessage(tpl.build(enq, settings));
    setSubject(defaultSubject(enq, settings));
    setComposer({ id: enq.id, channel });
  };

  const applyTemplate = (enq: EnquiryItem, id: string) => {
    const tpl = TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
    setTemplateId(tpl.id);
    setMessage(tpl.build(enq, settings));
  };

  const afterSend = (enq: EnquiryItem, how: string) => {
    setComposer(null);
    if (enq.status === "new") {
      void onStatusChange(enq.id, "reviewed", true);
      onToast(`${how} opened. Enquiry marked as replied.`);
    } else {
      onToast(`${how} opened.`);
    }
  };

  const sendWhatsApp = (enq: EnquiryItem) => {
    const number = toWhatsAppNumber(enq.phone);
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    afterSend(enq, "WhatsApp");
  };

  const sendGmail = (enq: EnquiryItem) => {
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(enq.email)}&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    afterSend(enq, "Gmail");
  };

  const sendMailApp = (enq: EnquiryItem) => {
    window.location.href = `mailto:${enq.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    afterSend(enq, "Mail app");
  };

  const copyPhone = async (enq: EnquiryItem) => {
    try {
      await navigator.clipboard.writeText(enq.phone);
      setCopiedId(enq.id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      onToast("Could not copy. Select the number manually.");
    }
  };

  const filterTabs: (Status | "all")[] = ["all", "new", "reviewed", "quoted", "archived"];
  const actionBtn =
    "inline-flex min-h-[38px] items-center gap-1.5 px-3 text-xs font-semibold rounded-sm border transition-colors";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101C2C]">Customer enquiries</h1>
          <p className="text-sm text-[#526171]">Reply on WhatsApp or email straight from here.</p>
        </div>
        <button
          type="button"
          onClick={() => downloadCsv(visible)}
          disabled={visible.length === 0}
          className={`${actionBtn} border-[#CBD5E1] bg-white text-[#101C2C] hover:border-[#101C2C] disabled:opacity-40`}
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Download CSV
        </button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by status">
          {filterTabs.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-[36px] px-3 text-xs font-semibold rounded-sm border ${
                filter === f
                  ? "bg-[#101C2C] text-white border-[#101C2C]"
                  : "bg-white text-[#17283B] border-[#D8E0E8] hover:border-[#101C2C]"
              }`}
            >
              {f === "all" ? "All" : STATUS_LABELS[f]}
              <span className={`ml-1.5 ${filter === f ? "text-[#FDBA74]" : "text-[#8193A6]"}`}>{counts[f]}</span>
            </button>
          ))}
        </div>
        <label className="relative lg:ml-auto lg:w-80">
          <span className="sr-only">Search enquiries</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8193A6]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, phone, product..."
            className="w-full min-h-[38px] pl-9 pr-3 text-sm border border-[#D8E0E8] rounded-sm bg-white focus:outline-none focus:border-[#101C2C]"
          />
        </label>
      </div>

      <div className="space-y-3">
        {visible.length === 0 ? (
          <p className="bg-white border border-[#D8E0E8] p-8 text-center text-sm text-[#526171]">
            {enquiries.length === 0
              ? "No enquiries yet. New quote requests from the website appear here."
              : "No enquiries match this filter."}
          </p>
        ) : (
          visible.map((enq) => {
            const isOpen = composer?.id === enq.id;
            const channel = composer?.channel;
            return (
              <article
                key={enq.id}
                className={`bg-white border rounded-sm ${enq.status === "new" ? "border-l-4 border-l-[#C2410C] border-[#D8E0E8]" : "border-[#D8E0E8]"}`}
              >
                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-display text-lg font-bold text-[#101C2C]">
                        {enq.name}
                        {enq.company && <span className="font-normal text-[#526171]"> · {enq.company}</span>}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#526171]">
                        <time dateTime={enq.createdAt} title={new Date(enq.createdAt).toLocaleString("en-IN")}>
                          {timeAgo(enq.createdAt)}
                        </time>
                        {enq.location && <> · {enq.location}</>}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={`Status for ${enq.name}`}
                        value={enq.status}
                        onChange={(e) => void onStatusChange(enq.id, e.target.value as Status)}
                        className={`min-h-[32px] px-2 text-xs font-semibold border rounded-sm cursor-pointer ${STATUS_STYLES[enq.status]}`}
                      >
                        {(Object.keys(STATUS_LABELS) as Status[]).map((s) => (
                          <option key={s} value={s}>
                            {STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <dl className="grid sm:grid-cols-3 gap-x-6 gap-y-1 text-sm">
                    <div>
                      <dt className="text-xs text-[#8193A6]">Product</dt>
                      <dd className="font-medium text-[#101C2C]">{enq.productOrService || "General"}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#8193A6]">Quantity</dt>
                      <dd className="font-medium text-[#101C2C]">{enq.quantity || "Not given"}</dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs text-[#8193A6]">Contact</dt>
                      <dd className="font-medium text-[#101C2C] truncate">
                        {enq.phone} · <span className="font-normal">{enq.email}</span>
                      </dd>
                    </div>
                  </dl>

                  <p className="text-sm text-[#202A35] bg-[#F7F9FB] p-3 border border-[#E2E8F0] whitespace-pre-line">
                    {enq.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openComposer(enq, "whatsapp")}
                      aria-expanded={isOpen && channel === "whatsapp"}
                      className={`${actionBtn} ${
                        isOpen && channel === "whatsapp"
                          ? "bg-[#178A45] border-[#178A45] text-white"
                          : "bg-[#1FA855] border-[#1FA855] text-white hover:bg-[#178A45]"
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => openComposer(enq, "email")}
                      aria-expanded={isOpen && channel === "email"}
                      className={`${actionBtn} ${
                        isOpen && channel === "email"
                          ? "bg-[#101C2C] border-[#101C2C] text-white"
                          : "bg-white border-[#101C2C] text-[#101C2C] hover:bg-[#101C2C] hover:text-white"
                      }`}
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Email
                    </button>
                    <a
                      href={`tel:${enq.phone.replace(/[^\d+]/g, "")}`}
                      className={`${actionBtn} bg-white border-[#CBD5E1] text-[#101C2C] hover:border-[#101C2C]`}
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      Call
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyPhone(enq)}
                      className={`${actionBtn} bg-white border-[#CBD5E1] text-[#101C2C] hover:border-[#101C2C]`}
                    >
                      {copiedId === enq.id ? (
                        <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                      {copiedId === enq.id ? "Copied" : "Copy number"}
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-[#D8E0E8] bg-[#F7F9FB] p-5 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-semibold text-[#101C2C]">
                        {channel === "whatsapp" ? `WhatsApp to ${enq.phone}` : `Email to ${enq.email}`}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setComposer(null)}
                        aria-label="Close reply"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#526171] hover:bg-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5" aria-label="Message templates">
                      {TEMPLATES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => applyTemplate(enq, t.id)}
                          aria-pressed={templateId === t.id}
                          className={`min-h-[32px] px-3 text-xs font-medium rounded-full border ${
                            templateId === t.id
                              ? "bg-[#FFF1E8] border-[#C2410C] text-[#B83B08]"
                              : "bg-white border-[#D8E0E8] text-[#17283B] hover:border-[#101C2C]"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {channel === "email" && (
                      <label className="block">
                        <span className="text-xs font-medium text-[#526171]">Subject</span>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="mt-1 w-full min-h-[38px] px-3 text-sm border border-[#CBD5E1] rounded-sm bg-white focus:outline-none focus:border-[#101C2C]"
                        />
                      </label>
                    )}

                    <label className="block">
                      <span className="text-xs font-medium text-[#526171]">Message</span>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={9}
                        className="mt-1 w-full px-3 py-2 text-sm leading-relaxed border border-[#CBD5E1] rounded-sm bg-white focus:outline-none focus:border-[#101C2C]"
                      />
                    </label>

                    <div className="flex flex-wrap items-center gap-2">
                      {channel === "whatsapp" ? (
                        <button
                          type="button"
                          onClick={() => sendWhatsApp(enq)}
                          disabled={!message.trim()}
                          className={`${actionBtn} bg-[#1FA855] border-[#1FA855] text-white hover:bg-[#178A45] disabled:opacity-40`}
                        >
                          <Send className="w-4 h-4" aria-hidden="true" />
                          Open in WhatsApp
                        </button>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => sendGmail(enq)}
                            disabled={!message.trim()}
                            className={`${actionBtn} bg-[#C2410C] border-[#C2410C] text-white hover:bg-[#9A3412] disabled:opacity-40`}
                          >
                            <Send className="w-4 h-4" aria-hidden="true" />
                            Open in Gmail
                          </button>
                          <button
                            type="button"
                            onClick={() => sendMailApp(enq)}
                            disabled={!message.trim()}
                            className={`${actionBtn} bg-white border-[#CBD5E1] text-[#101C2C] hover:border-[#101C2C] disabled:opacity-40`}
                          >
                            <Mail className="w-4 h-4" aria-hidden="true" />
                            Open mail app
                          </button>
                        </>
                      )}
                      <p className="text-xs text-[#8193A6]">
                        {channel === "whatsapp"
                          ? "WhatsApp opens with this message ready. Press send there."
                          : "Your email opens with this message ready. Press send there."}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
