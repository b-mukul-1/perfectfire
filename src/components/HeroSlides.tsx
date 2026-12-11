"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface HeroSlide {
  image: string;
  label: string;
  href: string;
}

const INTERVAL = 6000;

/**
 * Crossfading hero backdrop. Each slide slowly zooms while visible; a caption
 * names the system shown and links to its service page.
 */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [active, paused, slides.length]);

  const current = slides[active];

  return (
    <>
      <div className="hero-settle absolute inset-0" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.image}
            data-motion-ok
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover object-center opacity-60 ${i === active ? "hero-kenburns" : ""}`}
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <div
          className="absolute bottom-6 right-4 sm:right-6 lg:right-8 z-10 hidden md:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Link
            href={current.href}
            className="group flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white"
            aria-live="polite"
          >
            <span key={current.label} className="hero-caption">{current.label}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Hero images">
            {slides.map((slide, i) => (
              <button
                key={slide.image}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show ${slide.label}`}
                onClick={() => setActive(i)}
                className="relative h-1 w-10 overflow-hidden rounded-full bg-white/25"
              >
                <span
                  data-motion-ok
                  key={i === active ? `on-${active}` : "off"}
                  className={`absolute inset-y-0 left-0 rounded-full bg-[#FB923C] ${
                    i === active ? (paused ? "w-full" : "hero-progress") : i < active ? "w-full opacity-60" : "w-0"
                  }`}
                  style={{ animationDuration: `${INTERVAL}ms` }}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
