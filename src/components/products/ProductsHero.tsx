import Image from "next/image";
import type { ProductCategory } from "@/lib/productCategories";
import Breadcrumb from "../Breadcrumb";

export default function ProductsHero({ category }: { category: ProductCategory }) {
  const heroImage = category.heroImage || "/images/category_pots.webp";

  return (
    <section className="relative overflow-hidden bg-forest-950">
      {/* High-Resolution Photography Backdrop */}
      <div className="absolute inset-0">
        <Image
          src={heroImage}
          alt={`${category.title} collection at Wadi Al Lawami, Oman`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Luminous multi-stage gradient overlay for optimal readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/85 to-forest-950/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex min-h-[480px] flex-col justify-between pt-24 pb-8 sm:pt-28 md:min-h-[520px] md:pt-32 md:pb-10">
        <Breadcrumb
          tone="light"
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: `/products/${category.slug}` },
            { label: category.title },
          ]}
        />

        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/70 px-3.5 py-1 backdrop-blur-md border border-white/20 mb-3 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream-100">
              Wadi Al Lawami · Product Range
            </span>
          </div>

          <h1 className="font-display text-[36px] font-medium leading-[1.08] text-white sm:text-[44px] md:text-5xl drop-shadow-md">
            {category.title}
          </h1>
          <p className="mt-3 text-[16px] font-semibold text-emerald-300 drop-shadow">
            {category.tagline}
          </p>
          <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-cream-100/90 drop-shadow">
            {category.description}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between reveal-on-scroll delay-100">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:flex sm:flex-wrap sm:gap-x-6 rounded-2xl bg-forest-950/70 p-3.5 backdrop-blur-md border border-white/15 shadow-lg">
            {category.quickFacts.map(({ label, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-[12px] font-semibold text-cream-100/90"
              >
                <Icon className="h-4 w-4 shrink-0 text-emerald-300" strokeWidth={2} />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <p className="script-text self-start text-xl leading-tight text-cream-100 drop-shadow-md md:self-end md:text-right md:text-2xl">
            {category.script.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
