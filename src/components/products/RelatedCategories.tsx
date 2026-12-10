import { ArrowRight } from "lucide-react";
import { getRelatedShopCategories } from "@/lib/productCategories";
import Placeholder from "../Placeholder";
import { productPdfs, nurseryPdfs } from "@/lib/catalogPdfs";

const categoryImageMap: Record<string, string> = {
  "/nursery": "/images/nursery_greenhouse.webp",
  "/products/pots-planters": "/images/category_pots.webp",
  "/products/seeds-propagation": "/images/category_seeds.webp",
  "/products/soil-growing-media": "/images/category_soil.webp",
  "/products/watering-irrigation": "/images/category_irrigation.webp",
  "/products/garden-care-tools": "/images/category_tools.webp",
};

const categoryPdfMap: Record<string, string> = {
  "/nursery": nurseryPdfs.all,
  ...Object.fromEntries(
    Object.entries(productPdfs).map(([slug, pdf]) => [`/products/${slug}`, pdf])
  ),
};

export default function RelatedCategories({ currentHref }: { currentHref: string }) {
  const related = getRelatedShopCategories(currentHref);

  return (
    <section className="bg-cream-100 py-16 md:py-20">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center reveal-on-scroll">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            Explore More
          </p>
          <h2 className="mt-3 font-display text-2xl font-medium text-forest-950 md:text-3xl">
            Related Categories
          </h2>
        </div>

        <div className="mt-10 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:grid-cols-3 lg:grid-cols-5 sm:pb-0 reveal-on-scroll delay-100">
          {related.map((cat) => (
            <a
              key={cat.href}
              href={categoryPdfMap[cat.href] ?? cat.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-900/10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 min-w-[65vw] snap-center shrink-0 sm:min-w-0 sm:w-auto"
            >
              <Placeholder
                src={categoryImageMap[cat.href]}
                icon={cat.icon}
                palette={cat.palette}
                className="aspect-square w-full"
              />
              <div className="flex items-center justify-between gap-2 p-3.5 border-t border-forest-900/5">
                <span className="text-[13px] font-semibold text-forest-950 group-hover:text-forest-700 transition-colors">
                  {cat.label}
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-forest-900/5 text-forest-700 transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-forest-700 group-hover:text-white">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
