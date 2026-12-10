import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function NurseryShopLook() {
  return (
    <section className="bg-cream-100 py-14 md:py-18 border-t border-forest-900/10">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-8 sm:p-12 md:p-14 shadow-xl reveal-on-scroll">
          {/* Subtle Background Garden Oasis */}
          <div className="absolute inset-0">
            <Image
              src="/images/space_villa_garden.webp"
              alt="Ready-made botanical sets at Wadi Al Lawami, Oman"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-30 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/85 to-forest-950/60" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Plant &amp; Space Pairings
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-[36px] font-medium text-white leading-tight tracking-tight">
              Not Sure Which Plants Go Together?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-cream-100/90">
              See our ready-made plant and product sets for balconies, entrances, garden beds and home growing on the Home page.
            </p>
            <div className="mt-7">
              <Link
                href="/#ideas"
                className="inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
              >
                See Ideas for Your Space
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
