"use client";

import { useEffect } from "react";

interface AnalyticsTrackerProps {
  eventType: "blog_view" | "product_view";
  path: string;
  sourceSlug: string;
}

export function AnalyticsTracker({
  eventType,
  path,
  sourceSlug,
}: AnalyticsTrackerProps) {
  useEffect(() => {
    const payload = JSON.stringify({
      eventType,
      path,
      sourceSlug,
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        "/api/analytics",
        new Blob([payload], { type: "application/json" })
      );
    } else {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
      }).catch(() => {});
    }

    if (eventType !== "blog_view") return;

    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href") || "";

      if (href.startsWith("/products/")) {
        const productSlug = href.replace("/products/", "").split(/[?#]/)[0];
        const data = JSON.stringify({
          eventType: "blog_to_product_click",
          path,
          sourceSlug,
          targetSlug: productSlug,
        });
        navigator.sendBeacon?.(
          "/api/analytics",
          new Blob([data], { type: "application/json" })
        );
      } else if (href.startsWith("/contact")) {
        const data = JSON.stringify({
          eventType: "blog_to_quote_click",
          path,
          sourceSlug,
          targetSlug: "contact-quote",
        });
        navigator.sendBeacon?.(
          "/api/analytics",
          new Blob([data], { type: "application/json" })
        );
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [eventType, path, sourceSlug]);

  return null;
}
