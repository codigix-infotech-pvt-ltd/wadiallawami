"use client";

import Link from "next/link";
import { productCategories } from "@/lib/productCategories";

export default function ProductsSubNav({ activeSlug }: { activeSlug: string }) {
  return (
    <div className="sticky top-16 z-40 border-b border-forest-900/10 bg-cream-100/95 backdrop-blur md:top-20">
      <div className="container-page">
        <nav className="scrollbar-none flex gap-6 overflow-x-auto whitespace-nowrap py-4">
          {productCategories.map((cat) => {
            const active = cat.slug === activeSlug;
            return (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className={`border-b-2 pb-1 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "border-forest-700 text-forest-900"
                    : "border-transparent text-forest-900/55 hover:text-forest-900"
                }`}
              >
                {cat.navLabel}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
