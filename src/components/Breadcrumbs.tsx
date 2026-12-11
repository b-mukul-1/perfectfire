import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  tone?: "light" | "dark";
}) {
  const linkClass =
    tone === "dark"
      ? "text-[#A9BACB] hover:text-white transition-colors"
      : "text-[#526171] hover:text-[#101C2C] transition-colors";
  const activeClass = tone === "dark" ? "text-white font-medium" : "text-[#101C2C] font-medium";
  const iconClass = tone === "dark" ? "text-[#5C728A]" : "text-[#94A3B8]";

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className={`w-3.5 h-3.5 ${iconClass}`} />}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center ${linkClass}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={activeClass} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
