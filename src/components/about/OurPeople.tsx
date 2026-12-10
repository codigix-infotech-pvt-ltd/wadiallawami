import Image from "next/image";
import { ArrowRight, Users, Sparkles, Sprout, Heart, CheckCircle2 } from "lucide-react";

export default function OurPeople() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-20 md:py-26">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="container-page relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="reveal-on-scroll space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-4 py-1.5 backdrop-blur-md border border-white/20 shadow-sm">
            <Users className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-cream-100">
              Our People
            </span>
          </div>

          <h2 className="font-display text-[32px] font-medium leading-[1.12] text-white sm:text-[40px] md:text-[44px]">
            A Team That Loves What They Do
          </h2>

          <p className="text-[15.5px] leading-relaxed text-cream-100/90">
            Our team brings together horticultural knowledge, practical experience and a shared passion for plants and greener spaces. From nursery specialists to project support, we&apos;re here to help you at every step.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] p-3 border border-white/10 backdrop-blur-sm">
              <Sprout className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="text-xs font-semibold text-white">Nursery Specialists</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] p-3 border border-white/10 backdrop-blur-sm">
              <Heart className="h-4 w-4 shrink-0 text-amber-300" />
              <span className="text-xs font-semibold text-white">Dedicated Support</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#leadership"
              className="inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
            >
              Meet Our Team
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Real Team / Nursery Photography Showcase */}
        <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl reveal-on-scroll delay-100 group">
          <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-forest-900">
            <Image
              src="/images/about_heritage_nursery.webp"
              alt="Wadi Al Lawami nursery agronomy team and propagation facility in Oman"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />

            {/* Floating Top Badge */}
            <div className="absolute top-4 left-4 rounded-full bg-forest-950/80 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-emerald-300 border border-white/20">
              Nursery &amp; Cultivation Specialists
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-black/50 backdrop-blur-md border border-white/15">
              <p className="script-text text-xl font-medium text-white leading-tight">
                &quot;Healthy Plants. Happier People. A Greener Oman.&quot;
              </p>
              <p className="text-[11.5px] text-cream-200/80 mt-1 font-sans">
                Passionate horticulturalists cultivating green spaces across Oman
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

