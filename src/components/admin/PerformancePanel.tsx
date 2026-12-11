"use client";

import React from "react";
import type { AnalyticsSummary, SiteSettings } from "@/lib/types";
import { CheckCircle2, AlertCircle, BarChart3, ExternalLink } from "lucide-react";

export function PerformancePanel({
  analytics,
  settings,
  onOpenSeoSettings,
}: {
  analytics: AnalyticsSummary;
  settings: SiteSettings;
  onOpenSeoSettings: () => void;
}) {
  const gscConfigured = Boolean(settings.googleSiteVerification.trim());
  const bingConfigured = Boolean(settings.bingSiteVerification.trim());
  const gaConfigured = Boolean(settings.gaMeasurementId.trim());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101C2C]">
          SEO Performance &amp; Conversion Measurement
        </h1>
        <p className="text-sm text-[#526171] mt-1">
          Live on-site funnel telemetry recorded from real visitor sessions—no
          fabricated impressions, rankings, or traffic estimates.
        </p>
      </div>

      {/* Live Measured Funnel Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-[#D8E0E8] p-5">
          <p className="text-[11px] font-mono text-[#526171]">BLOG PAGE VIEWS</p>
          <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
            {analytics.blogViews}
          </p>
          <p className="text-xs text-[#526171] mt-1">Measured visits</p>
        </div>

        <div className="bg-white border border-[#D8E0E8] p-5">
          <p className="text-[11px] font-mono text-[#526171]">BLOG → PRODUCT</p>
          <p className="font-display text-3xl font-bold text-[#F36B32] mt-1">
            {analytics.blogToProductClicks}
          </p>
          <p className="text-xs text-[#526171] mt-1">Contextual clicks</p>
        </div>

        <div className="bg-white border border-[#D8E0E8] p-5">
          <p className="text-[11px] font-mono text-[#526171]">BLOG → QUOTE CTA</p>
          <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
            {analytics.blogToQuoteClicks}
          </p>
          <p className="text-xs text-[#526171] mt-1">Enquiry intent</p>
        </div>

        <div className="bg-white border border-[#D8E0E8] p-5">
          <p className="text-[11px] font-mono text-[#526171]">PRODUCT VIEWS</p>
          <p className="font-display text-3xl font-bold text-[#101C2C] mt-1">
            {analytics.productViews}
          </p>
          <p className="text-xs text-[#526171] mt-1">Catalogue pages</p>
        </div>

        <div className="bg-white border border-[#D8E0E8] p-5">
          <p className="text-[11px] font-mono text-[#526171]">QUOTE SUBMISSIONS</p>
          <p className="font-display text-3xl font-bold text-emerald-700 mt-1">
            {analytics.quoteSubmissions}
          </p>
          <p className="text-xs text-[#526171] mt-1">Stored enquiries</p>
        </div>
      </div>

      {/* External Search & Analytics Integrations */}
      <div className="bg-white border border-[#D8E0E8] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#F36B32]" />
            <h2 className="font-display text-lg font-bold text-[#101C2C]">
              Search Console, Webmaster &amp; Analytics Integration Status
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenSeoSettings}
            className="px-4 py-2 text-xs font-semibold bg-[#101C2C] text-white rounded-xs"
          >
            Configure Verification IDs
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 border border-[#D8E0E8] bg-[#F2F5F7] flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#101C2C]">Google Search Console</p>
              <p className="text-xs text-[#526171] mt-1">
                Tracks organic impressions, clicks, search queries, average
                position, and indexing status.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 shrink-0 ${
                gscConfigured
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {gscConfigured ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              {gscConfigured ? "TOKEN SET" : "PENDING"}
            </span>
          </div>

          <div className="p-4 border border-[#D8E0E8] bg-[#F2F5F7] flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#101C2C]">Google Analytics 4 (GA4)</p>
              <p className="text-xs text-[#526171] mt-1">
                Automatically injects gtag.js once your `G-...` Measurement ID is
                configured in SEO Settings.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 shrink-0 ${
                gaConfigured
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {gaConfigured ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              {gaConfigured ? settings.gaMeasurementId : "PENDING"}
            </span>
          </div>

          <div className="p-4 border border-[#D8E0E8] bg-[#F2F5F7] flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#101C2C]">Bing Webmaster Tools</p>
              <p className="text-xs text-[#526171] mt-1">
                Tracks Bing organic performance and AI search citation reporting.
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 shrink-0 ${
                bingConfigured
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {bingConfigured ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              {bingConfigured ? "TOKEN SET" : "PENDING"}
            </span>
          </div>

          <div className="p-4 border border-[#D8E0E8] bg-[#F2F5F7] flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#101C2C]">Dynamic XML Sitemap</p>
              <p className="text-xs text-[#526171] mt-1">
                Auto-updates whenever articles or products are published or
                unpublished.
              </p>
            </div>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-[#F36B32] hover:underline shrink-0"
            >
              <span>/sitemap.xml</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Measured Landing Pages & Blog -> Product Paths */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#D8E0E8]">
          <div className="px-5 py-3.5 border-b border-[#D8E0E8] font-display font-bold text-sm text-[#101C2C]">
            Top Measured Landing Pages
          </div>
          {analytics.topLandingPages.length === 0 ? (
            <p className="p-5 text-sm text-[#526171]">
              No landing-page views recorded yet. Views populate automatically as
              visitors read blog guides and product pages.
            </p>
          ) : (
            <div className="divide-y divide-[#D8E0E8]">
              {analytics.topLandingPages.map((row) => (
                <div
                  key={row.path}
                  className="px-5 py-3 flex items-center justify-between text-sm"
                >
                  <span className="font-mono text-xs text-[#101C2C]">{row.path}</span>
                  <span className="font-semibold text-[#F36B32]">{row.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#D8E0E8]">
          <div className="px-5 py-3.5 border-b border-[#D8E0E8] font-display font-bold text-sm text-[#101C2C]">
            Measured Blog → Product Visits
          </div>
          {analytics.topBlogToProductPaths.length === 0 ? (
            <p className="p-5 text-sm text-[#526171]">
              No contextual blog-to-product clicks recorded yet.
            </p>
          ) : (
            <div className="divide-y divide-[#D8E0E8]">
              {analytics.topBlogToProductPaths.map((row, idx) => (
                <div
                  key={`${row.sourceSlug}-${row.targetSlug}-${idx}`}
                  className="px-5 py-3 flex items-center justify-between text-xs"
                >
                  <span className="font-mono text-[#101C2C]">
                    /blog/{row.sourceSlug} → /products/{row.targetSlug}
                  </span>
                  <span className="font-semibold text-[#F36B32]">{row.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
