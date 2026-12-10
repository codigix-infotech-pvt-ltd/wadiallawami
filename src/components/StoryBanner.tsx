import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Tractor,
  Sprout,
  Store,
  Building2,
  TreePalm,
  Globe,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const roadmapItems = [
  {
    year: "1987",
    era: "Founding",
    title: "Al Siyabi Trading & Contracting",
    location: "Oman",
    icon: Tractor,
    desc: "Working farm business cultivating crops and managing agricultural land.",
    badge: "text-amber-300 bg-amber-500/20 border-amber-400/30",
    dot: "bg-amber-400 ring-amber-400/30",
  },
  {
    year: "2002",
    era: "Nursery",
    title: "Plant Propagation Facility",
    location: "Al Batinah, Oman",
    icon: Sprout,
    desc: "Specialized nursery propagating acclimatized flora for Oman's climate.",
    badge: "text-emerald-300 bg-emerald-500/20 border-emerald-400/30",
    dot: "bg-emerald-400 ring-emerald-400/30",
  },
  {
    year: "2005",
    era: "Retail",
    title: "Nile River Golden Garden",
    location: "Muscat, Oman",
    icon: Store,
    desc: "Retail garden centres across Muscat — the root of our 'Wadi' heritage name.",
    badge: "text-teal-300 bg-teal-500/20 border-teal-400/30",
    dot: "bg-teal-400 ring-teal-400/30",
  },
  {
    year: "2012",
    era: "Corporate",
    title: "Wadi Al Lawami International LLC",
    location: "Muscat, Oman",
    icon: Building2,
    desc: "Unified corporate supplier for regional commercial and landscape projects.",
    badge: "text-emerald-300 bg-emerald-500/25 border-emerald-400/40",
    dot: "bg-emerald-300 ring-emerald-300/40",
  },
  {
    year: "2019",
    era: "Production",
    title: "Wadi Al Lawami United",
    location: "Oman Farmlands",
    icon: TreePalm,
    desc: "Dedicated large-scale production farms cultivating mature specimen trees.",
    badge: "text-green-300 bg-green-500/20 border-green-400/30",
    dot: "bg-green-400 ring-green-400/30",
  },
  {
    year: "2025",
    era: "Global",
    title: "Ravenia International LLP",
    location: "India & Oman",
    icon: Globe,
    desc: "Cross-border sister company expanding nursery sourcing across Asia.",
    badge: "text-amber-300 bg-amber-500/25 border-amber-400/40",
    dot: "bg-amber-400 ring-amber-400/40",
  },
];

export default function StoryBanner() {
  return (
    <section id="story" className="relative overflow-hidden bg-forest-950 py-16 md:py-20">
      {/* Background Image with Ambient Vignette */}
      <div className="absolute inset-0">
        <Image
          src="/images/about_heritage_nursery.webp"
          alt="Wadi Al Lawami horticultural heritage in Oman since 1987"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Luminous gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/90 to-forest-950/82" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-black/50" />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/4 -right-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="container-page relative z-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12">
          {/* Left Side: Story & Narrative */}
          <div className="reveal-on-scroll space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-forest-900/90 px-3.5 py-1 backdrop-blur-md border border-white/20 shadow-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream-100">
                Our Horticultural Heritage
              </span>
            </div>

            <h2 className="font-display text-[28px] font-medium leading-[1.15] text-white sm:text-[36px] md:text-[40px] drop-shadow-lg">
              From One Farm to an International Supplier.
            </h2>

            <div className="space-y-3.5 text-[14.5px] leading-relaxed text-cream-100/90">
              <p>
                Wadi Al Lawami didn&apos;t start as a garden supply business, and it didn&apos;t start under this name. In 1987, it began as <strong className="text-white font-semibold">Al Siyabi Trading &amp; Contracting</strong>, a working farm business managing land and cultivating crops the hard way, long before &quot;sustainable horticulture&quot; was a phrase anyone used.
              </p>
              <p>
                By 2002, that farming knowledge had turned into a nursery, propagating plants for garden centres across Oman. By 2005, it had grown into a full agriculture and horticulture trade, with garden centres established across the Muscat Governorate under the name <strong className="text-white font-semibold">Nile River Golden Garden</strong>, the root of the name we carry today: <em className="text-emerald-300 font-medium">&quot;Wadi,&quot;</em> in both Arabic and Hindi, means river bed or valley, a deliberate nod back to that Nile River heritage.
              </p>
              <p>
                In 2012, the business became <strong className="text-white font-semibold">Wadi Al Lawami International LLC</strong>, bringing decades of farming and horticultural experience under one name with a base in Oman. That growth continued in 2019 with <strong className="text-white font-semibold">Wadi Al Lawami United</strong>, formed to give it a dedicated focus on growing, propagating and supplying the plants themselves, distinct from the wider trading business.
              </p>
              <p>
                Most recently, in 2025, that same instinct crossed the water: <strong className="text-white font-semibold">Ravenia International LLP</strong> was established in India as our sister company, extending the group&apos;s reach into one of the world&apos;s fastest-growing horticultural markets and giving customers on both sides of the Arabian Sea a single, trusted source.
              </p>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] p-2.5 border border-white/10 backdrop-blur-sm">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="text-xs font-semibold text-white">Acclimatized in Oman</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] p-2.5 border border-white/10 backdrop-blur-sm">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span className="text-xs font-semibold text-white">Direct Farm Sourcing</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 rounded-full bg-forest-600 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-forest-950/50 transition-all duration-300 hover:bg-forest-500 hover:scale-[1.02] border border-forest-400/40"
              >
                Wholesale &amp; Projects
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20"
              >
                Visit Our Locations
              </Link>
            </div>
          </div>

          {/* Right Side: Compact Designed Botanical Roadmap */}
          <div className="reveal-on-scroll delay-100">
            <div className="relative rounded-2xl border border-white/20 bg-forest-950/85 p-4 sm:p-5 backdrop-blur-2xl shadow-2xl ring-1 ring-white/10">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white leading-tight">
                      Botanical Heritage Roadmap
                    </h3>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-950/90 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-300 border border-emerald-400/30">
                  1987 — Present
                </span>
              </div>

              {/* Compact Continuous Roadmap Track */}
              <div className="relative pl-5 space-y-3 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-amber-400 before:via-emerald-400 before:to-emerald-500">
                {roadmapItems.map((item) => {
                  return (
                    <div key={item.year} className="relative group">
                      {/* Compact Node Dot */}
                      <div
                        className={`absolute -left-[19px] top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full bg-forest-950 border border-white/60 ring-2 ${item.dot}`}
                      >
                        <span className="h-1 w-1 rounded-full bg-white" />
                      </div>

                      {/* Compact Step Card */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-sm transition hover:bg-white/[0.08] hover:border-emerald-400/30">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-xs font-bold text-emerald-300">
                              {item.year}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.2 text-[9.5px] font-bold uppercase tracking-wider border ${item.badge}`}
                            >
                              {item.era}
                            </span>
                            <span className="text-xs font-semibold text-white truncate max-w-[140px] sm:max-w-[200px]">
                              {item.title}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 text-[10px] text-cream-200/60 shrink-0">
                            <MapPin className="h-2.5 w-2.5 text-emerald-400" />
                            <span className="hidden sm:inline">{item.location}</span>
                          </div>
                        </div>

                        <p className="mt-1 text-[11.5px] leading-snug text-cream-100/75">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Compact Footer Note */}
              <div className="mt-3.5 rounded-lg bg-white/[0.03] px-3 py-1.5 border border-white/10 text-center">
                <p className="text-[11px] text-cream-200/80">
                  <span className="text-emerald-400 font-semibold">1987:</span> 1 Farm in Oman →{" "}
                  <span className="text-amber-300 font-semibold">2025:</span> Regional Facilities &amp; India Hub
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
