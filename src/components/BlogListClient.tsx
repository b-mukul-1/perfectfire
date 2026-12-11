"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Clock, Layers } from "lucide-react";
import type { Article, Category } from "@/lib/types";

export function BlogListClient({
  articles,
  categories,
}: {
  articles: Article[];
  categories: Category[];
}) {
  const [selectedCluster, setSelectedCluster] = useState("All Clusters");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const clusterNames = useMemo(() => {
    const clusters = Array.from(
      new Set(articles.map((a) => a.clusterName).filter(Boolean))
    );
    return ["All Clusters", ...clusters];
  }, [articles]);

  const categoryNames = useMemo(() => {
    const names = categories.map((c) => c.name);
    for (const a of articles) {
      if (a.categoryName && !names.includes(a.categoryName)) {
        names.push(a.categoryName);
      }
    }
    return ["All", ...names];
  }, [categories, articles]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const clusterOk =
        selectedCluster === "All Clusters" || a.clusterName === selectedCluster;
      const catOk =
        selectedCategory === "All" || a.categoryName === selectedCategory;
      const q = query.trim().toLowerCase();
      const searchOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.primaryKeyword.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return clusterOk && catOk && searchOk;
    });
  }, [articles, selectedCluster, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Topic Cluster Tabs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono text-[#526171]">
          <Layers className="w-3.5 h-3.5 text-[#B83B08]" />
          <span>TOPIC CLUSTERS</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {clusterNames.map((cluster) => {
            const active = cluster === selectedCluster;
            return (
              <button
                key={cluster}
                type="button"
                onClick={() => setSelectedCluster(cluster)}
                className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-xs border transition-colors ${
                  active
                    ? "bg-[#C2410C] text-white border-[#C2410C]"
                    : "bg-[#F2F5F7] text-[#101C2C] border-[#D8E0E8] hover:border-[#101C2C]"
                }`}
              >
                {cluster}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category & Search Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#D8E0E8]">
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`min-h-[44px] px-3 py-1.5 text-xs font-medium rounded-xs border transition-colors ${
                  active
                    ? "bg-[#101C2C] text-white border-[#101C2C]"
                    : "bg-white text-[#202A35] border-[#CBD5E1] hover:border-[#101C2C]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, standards, keywords..."
            aria-label="Search blog articles"
            className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#CBD5E1] rounded-xs bg-white text-[#101C2C] focus:border-[#F36B32] focus:outline-none"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold text-[#101C2C]">
            No articles match your filter
          </p>
          <p className="text-sm text-[#526171]">
            Try selecting &ldquo;All Clusters&rdquo; or clearing your search term.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((art) => (
            <article
              key={art.id}
              className="border border-[#D8E0E8] bg-white flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/blog/${art.slug}`}
                  className="block relative aspect-[16/10] bg-[#101C2C] border-b border-[#D8E0E8] overflow-hidden"
                >
                  {art.featuredImage ? (
                    <Image
                      src={art.featuredImage}
                      alt={art.featuredImageAlt || art.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                      className="object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#9FB0C3]">
                      Fire Safety Guide
                    </div>
                  )}
                </Link>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#526171]">
                    <span className="font-semibold text-[#D93636]">
                      {art.categoryName}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {art.readingTimeMinutes} min read
                    </span>
                  </div>

                  {art.clusterName && (
                    <p className="font-mono text-[11px] text-[#17283B] bg-[#F2F5F7] inline-block px-2 py-0.5 border border-[#D8E0E8]">
                      {art.clusterName}
                    </p>
                  )}

                  <h2 className="font-display text-xl font-bold text-[#101C2C] leading-snug">
                    <Link
                      href={`/blog/${art.slug}`}
                      className="hover:text-[#B83B08] transition-colors"
                    >
                      {art.title}
                    </Link>
                  </h2>

                  <p className="text-sm text-[#526171] leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F2F5F7] border-t border-[#D8E0E8] flex items-center justify-between text-xs">
                <span className="text-[#526171]">
                  {art.publishedAt
                    ? new Date(art.publishedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })
                    : ""}
                </span>
                <Link
                  href={`/blog/${art.slug}`}
                  className="inline-flex items-center min-h-[44px] font-semibold text-[#101C2C] hover:text-[#B83B08]"
                >
                  Read Article
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
