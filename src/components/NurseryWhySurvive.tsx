import Image from "next/image";
import { ShieldCheck, Sprout, Award, Leaf } from "lucide-react";

const points = [
  {
    title: "Hardened, Not Just Imported",
    desc: "Every plant on this page has spent time acclimatising on our own site before it reaches you, not shipped in and sold the same week.",
    icon: ShieldCheck,
  },
  {
    title: "Stock You Can Ask About",
    desc: "Availability changes with the seasons. Enquire before visiting and our team will confirm exactly what’s ready today.",
    icon: Sprout,
  },
  {
    title: "Grown Across Decades of Experience",
    desc: "This nursery traces back to plant propagation work we’ve been doing since 2002, not a business that started stocking plants last year.",
    icon: Award,
  },
];

export default function NurseryWhySurvive() {
  return (
    <section className="bg-cream-200/50 py-20 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div className="reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Acclimatization Standard
          </div>
          <h2 className="mt-4 font-display text-[28px] font-medium leading-tight text-forest-950 md:text-[36px]">
            Why Our Plants Survive Their First Omani Summer.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-forest-900/70">
            Imported nursery stock often shocks and wilts under the Gulf heat. At Wadi Al Lawami, our stock undergoes rigorous conditioning in our local propagation houses.
          </p>

          <div className="mt-8 space-y-6">
            {points.map((p) => (
              <div key={p.title} className="flex gap-4 group">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-forest-700 shadow-sm ring-1 ring-forest-900/10 transition-colors group-hover:bg-forest-700 group-hover:text-white">
                  <p.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold tracking-wide text-forest-950">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-forest-900/65">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Nursery Conditioning Photography */}
        <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-forest-950/10 reveal-on-scroll delay-100 group hidden lg:block">
          <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden">
            <Image
              src="/images/nursery_conditioning_clean.jpg"
              alt="Behind the scenes at Wadi Al Lawami plant nursery, Oman"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/20 to-transparent" />

            {/* Micro Badge */}
            <div className="absolute top-4 left-4 rounded-full bg-forest-950/80 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-emerald-300 border border-white/20">
              Proprietary Conditioning
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <Leaf className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-white">
                    Proven Desert Resilience
                  </p>
                  <p className="text-[12px] text-cream-200/75">
                    Acclimatized on site in Seeb, Oman
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
