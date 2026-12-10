import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";

export default function WhoWeAre() {
  return (
    <section className="bg-cream-100 py-16 md:py-24 border-b border-forest-900/5">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="reveal-on-scroll">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            More Than a Nursery
          </p>
          <h2 className="mt-3 font-display text-[28px] font-medium leading-tight text-forest-950 md:text-[34px]">
            More Than a Nursery, a Commitment to Greener Living
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-forest-900/75">
            Wadi Al Lawami International LLC is a leading nursery and garden supply company in Oman, offering a wide range of plants, garden products and project supply solutions. From home gardens to large-scale developments, we combine horticultural expertise with reliable supply and practical guidance to help our customers grow with confidence.
          </p>
          <Link
            href="/products/pots-planters"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
          >
            Our Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative overflow-hidden rounded-3xl shadow-xl border border-forest-900/10 reveal-on-scroll delay-100 group hidden lg:block">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-950">
            <Image
              src="/images/hero_oman_garden.webp"
              alt="Wadi Al Lawami nursery in Oman"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2.5 p-6 pointer-events-none">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur-md ring-1 ring-white/30 text-emerald-300">
                <Leaf className="h-4 w-4" strokeWidth={2} />
              </span>
              <p className="text-[14px] font-semibold text-white drop-shadow">
                Healthy Plants · Practical Guidance · Greener Living
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

