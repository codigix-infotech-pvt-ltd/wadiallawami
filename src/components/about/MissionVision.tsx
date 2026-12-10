import Image from "next/image";
import { Quote, Sparkles, Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 md:py-26">
      {/* Background Image with Luminous Gradient Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/space_villa_garden.webp"
          alt="Lush green garden landscape in Oman"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30 transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/98 via-forest-950/90 to-forest-950/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-black/40" />
      </div>

      <div className="container-page relative z-10">
        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cream-100 border border-white/15 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            Purpose &amp; Ambition
          </div>
          <h2 className="font-display text-3xl font-medium leading-tight text-white sm:text-4xl md:text-[42px]">
            Greener Spaces for a Better Tomorrow
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-cream-200/80">
            Dedicated to enriching homes, communities, and commercial landscapes across the Sultanate of Oman.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 reveal-on-scroll delay-100">
          {/* Mission Card */}
          <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur-xl shadow-xl transition-all hover:bg-white/[0.08] hover:border-emerald-400/40">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-inner">
                <Target className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Strategic Mission
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Our Mission
                </h3>
              </div>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-cream-100/90">
              To provide high-quality plants, garden supplies and expert guidance that help individuals, businesses and communities create greener, healthier and more sustainable spaces.
            </p>
          </div>

          {/* Vision Card */}
          <div className="rounded-3xl border border-white/15 bg-white/[0.05] p-7 backdrop-blur-xl shadow-xl transition-all hover:bg-white/[0.08] hover:border-emerald-400/40">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-inner">
                <Eye className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Long-Term Vision
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Our Vision
                </h3>
              </div>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-cream-100/90">
              To be Oman&apos;s most trusted nursery and garden supply partner, known for quality, reliability and a commitment to a greener environment.
            </p>
          </div>

          {/* Core Philosophy Card */}
          <div className="rounded-3xl border border-emerald-400/30 bg-emerald-950/70 p-7 backdrop-blur-xl shadow-xl flex flex-col justify-between">
            <div>
              <Quote className="h-8 w-8 text-emerald-400/60" />
              <p className="mt-3 font-display text-[19px] sm:text-[20px] font-medium leading-snug text-white">
                &quot;We don&apos;t just supply plants, we help people grow better spaces.&quot;
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-300">35+ Years Heritage</span>
              <span className="text-[11px] text-cream-200/60 font-medium">Seeb, Muscat, Oman</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

