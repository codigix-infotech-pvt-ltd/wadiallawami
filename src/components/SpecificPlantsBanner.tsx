import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HelpCircle } from "lucide-react";

export default function SpecificPlantsBanner() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-16 md:py-20">
      {/* Background Greenhouse Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/nursery_greenhouse.webp"
          alt="Wadi Al Lawami nursery propagation greenhouse in Oman"
          fill
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/85 to-forest-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex flex-col items-start gap-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-3.5 py-1 backdrop-blur-md border border-white/20 mb-3">
            <HelpCircle className="h-3.5 w-3.5 text-amber-300" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream-100">
              Custom Inquiries
            </span>
          </div>
          <h2 className="font-display text-[26px] font-medium leading-tight text-white md:text-[32px]">
            Looking for Specific or Rare Botanical Varieties?
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-cream-100/85">
            Can&apos;t find a specific palm size, exotic specimen, or volume requirement? Our agronomy team sources and propagates custom requests directly from our partner network in Oman and India.
          </p>
        </div>

        <div className="reveal-on-scroll delay-100 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl transition-all duration-200 hover:bg-cream-100 hover:scale-[1.03] active:scale-95"
          >
            Enquire With Our Team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
