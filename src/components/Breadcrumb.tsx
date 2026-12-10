import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({
  items,
  tone = "light",
}: {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}) {
  const base = tone === "light" ? "text-white/70" : "text-forest-900/55";
  const current = tone === "light" ? "text-white" : "text-forest-900";
  const hover = tone === "light" ? "hover:text-white" : "hover:text-forest-900";

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px]">
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={item.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className={`h-3 w-3 ${base}`} />}
            {item.href && !isLast ? (
              <Link href={item.href} className={`${base} font-medium transition-colors ${hover}`}>
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium ${isLast ? current : base}`}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
