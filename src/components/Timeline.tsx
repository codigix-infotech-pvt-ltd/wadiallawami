import Link from "next/link";
import {
  Tractor,
  Sprout,
  Store,
  Building2,
  TreePalm,
  Globe2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const milestones = [
  {
    year: "1987",
    title: "Al Siyabi Trading",
    label: "Agricultural Roots",
    icon: Tractor,
    tag: "Founding",
  },
  {
    year: "2002",
    title: "Propagation Nursery",
    label: "Acclimatized Flora",
    icon: Sprout,
    tag: "Propagation",
  },
  {
    year: "2005",
    title: "Nile River Garden",
    label: "Muscat Retail Centers",
    icon: Store,
    tag: "Retail",
  },
  {
    year: "2012",
    title: "Wadi Al Lawami LLC",
    label: "Corporate Supplier",
    icon: Building2,
    tag: "Corporate",
  },
  {
    year: "2019",
    title: "Wadi Al Lawami United",
    label: "Specimen Tree Farms",
    icon: TreePalm,
    tag: "Production",
  },
  {
    year: "2025",
    title: "Ravenia International",
    label: "India & Global Hub",
    icon: Globe2,
    tag: "Global Hub",
  },
];

export default function Timeline() {
  return (
    <section className="relative overflow-hidden bg-cream-300/60 py-16 md:py-20 border-b border-forest-900/5">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,300px)_1fr] lg:items-center lg:gap-14">
          
          {/* Left Column: Heading & Narrative */}
          <div className="flex flex-col items-start reveal-on-scroll">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-forest-700 mb-3">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Heritage &amp; Growth
            </div>

            <h2 className="font-display text-2xl font-medium leading-[1.2] text-forest-950 sm:text-3xl md:text-[32px]">
              Growing With Oman
              <br className="hidden sm:inline" />
              {" "}Since 1987
            </h2>

            <p className="mt-3.5 text-[14.5px] leading-relaxed text-forest-900/75 max-w-sm">
              A 38+ year journey of horticultural dedication — from our very first farmlands in Oman to international botanical operations.
            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-forest-900/10 transition-all duration-200 hover:bg-forest-700 hover:scale-[1.02] active:scale-95"
            >
              Our Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Column: Interactive 6-Stage Timeline with Continuous Dotted Extension */}
          <div className="relative reveal-on-scroll delay-100">
            {/* Desktop Timeline Track Layer */}
            <div className="hidden lg:block absolute left-0 right-0 top-[22px] pointer-events-none">
              {/* Solid gradient line spanning from first node (center ~8.33%) to 6th node (center ~91.66%) */}
              <div className="absolute left-[8.33%] right-[8.33%] h-[2px] bg-gradient-to-r from-amber-500 via-emerald-600 to-forest-800 shadow-xs" />

              {/* Continuing Dotted Line Extending into Future from 2025 onwards */}
              <div className="absolute left-[91.66%] -right-8 flex items-center">
                <div className="w-full border-t-2 border-dashed border-emerald-600/70" />
                <span className="shrink-0 -ml-1 text-emerald-700 font-bold text-xs animate-pulse">
                  →
                </span>
              </div>
            </div>

            {/* Grid of Milestone Nodes */}
            <div className="grid grid-cols-2 gap-y-10 gap-x-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-2">
              {milestones.map((m, idx) => {
                const Icon = m.icon;
                const isLast = idx === milestones.length - 1;

                return (
                  <div
                    key={m.year}
                    className="relative flex flex-col items-center text-center group"
                  >
                    {/* Node Icon Circle */}
                    <div className="relative z-10 flex items-center justify-center">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-white ring-4 ring-cream-300/80 border border-forest-900/15 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-500 group-hover:bg-forest-900 group-hover:text-emerald-300 text-forest-800">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                      </span>

                      {/* Small Live Pulse Badge on Last Node (2025/Future) */}
                      {isLast && (
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                        </span>
                      )}
                    </div>

                    {/* Text Details */}
                    <div className="mt-3.5 flex flex-col items-center">
                      <span className="font-display text-[17px] font-bold text-forest-950 transition-colors group-hover:text-forest-700">
                        {m.year}
                      </span>
                      
                      <p className="mt-1 font-semibold text-[12px] leading-tight text-forest-950/90 max-w-[110px]">
                        {m.title}
                      </p>
                      
                      <p className="mt-0.5 text-[10.5px] leading-snug text-forest-900/60 max-w-[110px]">
                        {m.label}
                      </p>
                    </div>

                    {/* Mobile/Tablet Continuing Indicator on the Last Card */}
                    {isLast && (
                      <div className="lg:hidden mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800 border border-emerald-500/25">
                        <span>Ongoing</span>
                        <span className="animate-pulse">···</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Subtle "Journey Continues" Ribbon below on desktop */}
            <div className="hidden lg:flex justify-end mt-4 pr-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800/80">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Continuously expanding into future horizons
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
