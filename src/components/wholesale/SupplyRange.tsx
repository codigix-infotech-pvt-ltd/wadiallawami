import Link from "next/link";
import Image from "next/image";
import { ArrowRight, TreePalm, Amphora, Shovel, Droplet, Wrench, Layers, Sparkles } from "lucide-react";

const items = [
  {
    title: "Specimen Palms & Trees",
    desc: "Large-caliper, instant-impact palms and trees, hardened and ready for immediate landscape installation.",
    icon: TreePalm,
    image: "/images/hero_oman_garden.webp",
    href: "/nursery",
    tag: "Specimen Palms",
  },
  {
    title: "Commercial Planters",
    desc: "Large-format, heavy-duty planters built for architectural and high-traffic project use.",
    icon: Amphora,
    image: "/images/category_pots.webp",
    href: "/products/pots-planters",
    tag: "Architectural Pots",
  },
  {
    title: "Bulk Soil Blends & Mulch",
    desc: "Custom-engineered growing media, mulch and soil conditioners, supplied at project scale.",
    icon: Shovel,
    image: "/images/category_soil.webp",
    href: "/products/soil-growing-media",
    tag: "Bulk Growing Media",
  },
  {
    title: "Commercial Irrigation",
    desc: "High-volume drip lines, valves, pipe and controllers sized for full-site installation.",
    icon: Droplet,
    image: "/images/category_irrigation.webp",
    href: "/products/watering-irrigation",
    tag: "Turnkey Irrigation",
  },
  {
    title: "Contractor Tools & Care",
    desc: "Heavy-duty landscaping tools, sprayers and turf maintenance supplies for ongoing site care.",
    icon: Wrench,
    image: "/images/category_tools.webp",
    href: "/products/garden-care-tools",
    tag: "Commercial Tools",
  },
  {
    title: "Turf & Bulk Groundcover",
    desc: "Palletised turf and bulk groundcover plugs for fast, even site coverage.",
    icon: Layers,
    image: "/images/nursery_greenhouse.webp",
    href: "/nursery",
    tag: "Instant Turf",
  },
];

export default function SupplyRange() {
  return (
    <section className="bg-cream-200/60 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Our Supply Range
          </div>
          <h2 className="font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            Complete Solutions for Projects
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/70">
            Turnkey horticultural supply tailored for contractors, civil engineers and master developers.
          </p>
        </div>

        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:pb-0 reveal-on-scroll delay-100">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-forest-900/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 min-w-[75vw] snap-center shrink-0 sm:min-w-0 sm:w-auto"
              >
                <div>
                  {/* Real Category Photo */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-950">
                    <Image
                      src={item.image}
                      alt={`${item.title} wholesale supply in Oman`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-106"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-black/20" />

                    {/* Floating Tag */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-forest-950/80 backdrop-blur-md px-3 py-1 text-[10.5px] font-bold text-cream-100 border border-white/20">
                      <Icon className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{item.tag}</span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5">
                    <h3 className="font-display text-[16.5px] font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-forest-900/65">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="px-5 pb-4 pt-3 border-t border-forest-900/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 group-hover:text-emerald-900">
                    Explore Specifications
                  </span>
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-forest-800 text-white transition-transform group-hover:translate-x-1 group-hover:bg-emerald-600">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
