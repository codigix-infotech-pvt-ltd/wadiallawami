import Image from "next/image";
import {
  Building2,
  Sprout,
  ShieldCheck,
  Globe2,
  Handshake,
} from "lucide-react";

const stakeholderGroups = [
  {
    category: "Hospitality & Developers",
    title: "Commercial & Resort Partners",
    desc: "Supplying containerized specimen palms, luxury planters, and irrigation for 5-star resorts and gated communities.",
    icon: Building2,
    image: "/images/project_luxury_resort.webp",
    partners: [
      "Luxury Beachfront Resorts",
      "Master Community Developers",
      "Tier-1 EPC Contractors",
      "Private Architectural Estates",
    ],
    badge: "Commercial Scale",
  },
  {
    category: "Horticultural Corridor",
    title: "International Governance",
    desc: "Bridging botanical expertise and supply corridors between Oman and India under a unified corporate group.",
    icon: Globe2,
    image: "/images/about_heritage_nursery.webp",
    partners: [
      "Wadi Al Lawami (Oman HQ)",
      "Ravenia International (India)",
      "Wadi Al Lawami United (Farms)",
      "Global Propagation Labs",
    ],
    badge: "Oman-India Hub",
  },
  {
    category: "Agronomy Network",
    title: "Local Farming Community",
    desc: "Collaborating with local Omani farmers, researchers, and substrate producers to foster climate-resilient flora.",
    icon: Sprout,
    image: "/images/category_soil.webp",
    partners: [
      "Seeb Propagation Farms",
      "Acclimatized Native Flora",
      "Organic Compost Suppliers",
      "Oman Vision 2040 Greening",
    ],
    badge: "Local Value Added",
  },
];

export default function OurStakeholders() {
  return (
    <section className="bg-cream-100 py-12 md:py-16 border-b border-forest-900/10">
      <div className="container-page">
        {/* Section Header (Compact) */}
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-700 mb-2 border border-forest-900/10">
            <Handshake className="h-3 w-3 text-emerald-600" />
            Governance &amp; Ecosystem
          </div>
          <h2 className="font-display text-2xl font-medium text-forest-950 sm:text-3xl leading-tight">
            Strategic Partners &amp; Ecosystem
          </h2>
          <p className="mt-2 text-[13.5px] leading-relaxed text-forest-900/70">
            Long-standing collaborations across commercial development, cross-border horticultural supply, and local agronomy.
          </p>
        </div>

        {/* Stakeholder 3-Column Single-Line Row */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 reveal-on-scroll delay-100">
          {stakeholderGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-forest-900/10 shadow-xs transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div>
                  {/* Photo Header (Compact) */}
                  <div className="relative aspect-[16/8] w-full overflow-hidden bg-forest-950">
                    <Image
                      src={group.image}
                      alt={`${group.title} - Wadi Al Lawami Stakeholders`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/20 to-transparent pointer-events-none" />

                    {/* Floating Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-forest-950/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-cream-100 border border-white/20">
                      <Icon className="h-3 w-3 text-emerald-400" />
                      <span>{group.category}</span>
                    </div>

                    <div className="absolute bottom-2 right-2 rounded-md bg-black/50 backdrop-blur-md px-2 py-0.5 text-[10px] font-semibold text-emerald-300 border border-white/15">
                      {group.badge}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5">
                    <h3 className="font-display text-base sm:text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-forest-900/70 line-clamp-2">
                      {group.desc}
                    </p>

                    {/* Key Stakeholder Badges */}
                    <div className="mt-3.5 space-y-1.5 pt-3 border-t border-forest-900/10">
                      <div className="grid grid-cols-1 gap-1.5">
                        {group.partners.map((partner) => (
                          <div
                            key={partner}
                            className="flex items-center gap-1.5 rounded-lg bg-cream-200/60 px-2.5 py-1 text-[11px] font-medium text-forest-950 border border-forest-900/5"
                          >
                            <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
                              <ShieldCheck className="h-2.5 w-2.5" />
                            </span>
                            <span className="truncate">{partner}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
