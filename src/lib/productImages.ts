import fs from "fs";
import path from "path";
import { featuredProducts } from "@/lib/featuredProducts";

/**
 * Server-only (build time). Product photos are optional:
 * public/images/products/<slug>/<product-id>.(webp|jpg|jpeg|png)
 * Returns { "<slug>/<id>": "/images/products/<slug>/<id>.ext" } for the photos that exist.
 */
export function findProductImages(slug?: string): Record<string, string> {
  const found: Record<string, string> = {};
  const slugs = slug ? [slug] : Object.keys(featuredProducts);
  for (const sl of slugs) {
    for (const item of (featuredProducts[sl]?.groups ?? []).flatMap((g) => g.items)) {
      for (const ext of ["webp", "jpg", "jpeg", "png"]) {
        const rel = `/images/products/${sl}/${item.id}.${ext}`;
        if (fs.existsSync(path.join(process.cwd(), "public", rel))) {
          found[`${sl}/${item.id}`] = rel;
          break;
        }
      }
    }
  }
  return found;
}
