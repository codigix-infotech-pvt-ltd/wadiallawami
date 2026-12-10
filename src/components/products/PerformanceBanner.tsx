import Image from "next/image";
import { Leaf, ShieldCheck } from "lucide-react";
import type { ProductCategory } from "@/lib/productCategories";

export default function PerformanceBanner({ category }: { category: ProductCategory }) {
  const { performance } = category;
  const bannerImage = category.heroImage || "/images/category_pots.webp";

  return (
    <section className="bg-cream-200/50 py-16 md:py-22">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,440px)_1fr] lg:items-center lg:gap-14">
        {/* Real Product Performance Photography */}
        <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-forest-950/10 group reveal-on-scroll">
          <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-forest-950">
            <Image
              src={bannerImage}
              alt={`${performance.title} - Wadi Al Lawami`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-black/20" />

            {/* Micro Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full bg-forest-950/80 backdrop-blur-md px-3 py-1 text-xs font-semibold text-emerald-300 border border-white/20">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Oman Climate Tested
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/40 backdrop-blur-md border border-white/15">
              <p className="text-xs font-bold text-white">
                Thermal &amp; UV Protection Engineered
              </p>
              <p className="text-[11px] text-cream-200/80 mt-0.5">
                Formulated for long-term outdoor endurance
              </p>
            </div>
          </div>
        </div>

        {/* Content & Features */}
        <div className="reveal-on-scroll delay-100">
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-forest-700">
            <Leaf className="h-3.5 w-3.5 text-emerald-600" />
            {performance.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-[28px] font-medium leading-tight text-forest-950 md:text-[34px]">
            {performance.title}
          </h2>
          <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-forest-900/70">
            {performance.description}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
            {performance.features.map((f) => (
              <div key={f.label} className="flex items-start gap-3.5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-forest-800 shadow-xs ring-1 ring-forest-900/10">
                  <f.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[14px] font-bold text-forest-950">{f.label}</h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-forest-900/65">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
