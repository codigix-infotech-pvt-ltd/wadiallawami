import { ArrowRight, FileText } from "lucide-react";
import { getProductCategory } from "@/lib/productCategories";
import { featuredProducts } from "@/lib/featuredProducts";
import ProductTile from "./ProductTile";

/**
 * Primary products of the category (from the product list), then Explore More -> category PDF
 * for everything else.
 */
export default function ProductCatalogSection({
  categorySlug,
  images,
}: {
  categorySlug: string;
  /** "<slug>/<product id>" -> public image path, only for photos that exist. */
  images: Record<string, string>;
}) {
  const category = getProductCategory(categorySlug);
  const featured = featuredProducts[categorySlug];
  if (!category || !featured) return null;

  // Position of each tile across all groups, used to pick a stand-in photo.
  let position = 0;
  const imageFor = (id: string) =>
    images[`${categorySlug}/${id}`] ??
    featured.fallbackImages[position++ % featured.fallbackImages.length];

  return (
    <section className="bg-cream-100 py-12 md:py-16">
      <div className="container-page">
        <div className="space-y-12">
          {featured.groups.map((group, gi) => (
            <div key={group.title ?? gi}>
              {group.title && (
                <div className="mb-5 flex items-center gap-3">
                  <h3 className="font-display text-xl font-medium text-forest-950">
                    {group.title}
                  </h3>
                  <span className="h-px flex-1 bg-forest-900/10" />
                </div>
              )}
              <div className="grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {group.items.map((product) => (
                  <ProductTile
                    key={product.id}
                    product={product}
                    image={imageFor(product.id)}
                    categoryTitle={category.title}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Explore More -> this category's PDF catalogue */}
        <div className="mt-12 flex flex-col items-center gap-2 text-center">
          <a
            href={featured.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-forest-700 hover:scale-[1.02] active:scale-95"
          >
            <FileText className="h-4 w-4 text-emerald-300" />
            <span>Explore More</span>
            <ArrowRight className="h-4 w-4 text-emerald-300" />
          </a>
          <span className="text-[12px] text-forest-900/60">
            {featured.showsAll
              ? `Full sizes and specifications in the ${category.title} catalogue (PDF)`
              : `All other ${category.title.toLowerCase()} products are in the full catalogue (PDF)`}
          </span>
        </div>
      </div>
    </section>
  );
}
