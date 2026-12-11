"use client";

import React, { useState } from "react";
import Image from "next/image";

export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const validImages = images.filter(Boolean);
  const [selected, setSelected] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="aspect-[4/3] bg-[#F2F5F7] border border-[#D8E0E8] flex items-center justify-center text-sm text-[#526171]">
        Equipment image pending verification
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] bg-[#F2F5F7] border border-[#D8E0E8] overflow-hidden">
        <Image
          src={validImages[selected] || validImages[0]}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          className="object-cover"
        />
      </div>

      {validImages.length > 1 && (
        <div className="grid grid-cols-4 gap-2">
          {validImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelected(idx)}
              aria-label={`Show ${alt} view ${idx + 1}`}
              aria-pressed={idx === selected}
              className={`relative min-h-[44px] aspect-[4/3] overflow-hidden border transition-colors ${
                idx === selected
                  ? "border-[#F36B32] ring-1 ring-[#F36B32]"
                  : "border-[#D8E0E8] opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={img}
                alt={`${alt} view ${idx + 1}`}
                fill
                sizes="140px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
