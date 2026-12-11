"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Flame, Search } from "lucide-react";
import type { Product } from "@/lib/types";

export function ProductsCatalogueClient({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ["All", ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.extinguishingAgent.toLowerCase().includes(q) ||
        p.fireClasses.some((fc) => fc.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D8E0E8]">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-medium rounded-xs border transition-colors ${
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

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search agent or fire class..."
            aria-label="Search fire protection equipment"
            className="w-full pl-9 pr-3.5 py-2 text-sm border border-[#CBD5E1] rounded-xs bg-white text-[#101C2C] focus:border-[#F36B32] focus:outline-none"
          />
        </div>
      </div>

      {/* Product Rows / Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#F2F5F7] border border-[#D8E0E8] p-10 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-[#101C2C]">
            No matching equipment categories found
          </p>
          <p className="text-sm text-[#526171]">
            Try clearing your search filter or contact us directly for specific
            equipment requirements.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="border border-[#D8E0E8] bg-white flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/products/${product.slug}`}
                  className="block relative aspect-[4/3] bg-[#F2F5F7] border-b border-[#D8E0E8] overflow-hidden"
                >
                  {product.primaryImage ? (
                    <Image
                      src={product.primaryImage}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-[#526171]">
                      Image Pending
                    </div>
                  )}
                </Link>

                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#526171]">
                      {product.productType || product.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#D93636]">
                      <Flame className="w-3.5 h-3.5" />
                      {product.fireClasses.join(" · ")}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-[#101C2C]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#B83B08] transition-colors"
                    >
                      {product.name}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[#202A35] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  <dl className="pt-3 border-t border-[#E2E8F0] space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold text-[#526171]">Agent</dt>
                      <dd className="text-[#101C2C] text-right">
                        {product.extinguishingAgent}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold text-[#526171]">Capacities</dt>
                      <dd className="text-[#101C2C] text-right">{product.capacity}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold text-[#526171]">Standards</dt>
                      <dd className="font-mono text-xs text-[#101C2C] text-right">
                        {product.applicableStandards.join(", ")}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-5 bg-[#F2F5F7] border-t border-[#D8E0E8] flex flex-wrap items-center gap-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#101C2C] hover:bg-[#17283B] rounded-sm transition-colors"
                >
                  View Details
                </Link>
                <Link
                  href={`/contact?product=${encodeURIComponent(product.name)}#quote-form`}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-sm transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
