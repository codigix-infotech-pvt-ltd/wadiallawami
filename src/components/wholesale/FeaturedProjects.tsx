import Image from "next/image";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";

const projects = [
  {
    name: "Luxury Hotel & Resort",
    location: "Muscat Waterfront",
    desc: "Specimen palms, poolside planting and irrigation for a full resort landscape.",
    image: "/images/project_luxury_resort.webp",
    tag: "Hospitality Resort",
  },
  {
    name: "Government & Corporate Plazas",
    location: "Muscat Financial District",
    desc: "Structured planting and commercial planters for civic and corporate public space.",
    image: "/images/category_pots.webp",
    tag: "Civic & Corporate Plaza",
  },
  {
    name: "Public Park & Greenbelt",
    location: "Sultanate Municipality",
    desc: "Turf, groundcover and shade tree supply for municipal green space projects.",
    image: "/images/hero_oman_garden.webp",
    tag: "Municipal Greenbelt",
  },
  {
    name: "Gated Residential Community",
    location: "Muscat Hills, Al Mouj",
    desc: "Estate-scale planting and irrigation for a residential masterplan development.",
    image: "/images/space_villa_garden.webp",
    tag: "Residential Masterplan",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="featured-projects" className="bg-forest-950 py-20 md:py-24">
      <div className="container-page">
        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/80 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-cream-100 border border-white/15 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            Featured Projects
          </div>
          <h2 className="font-display text-[30px] font-medium leading-tight text-white sm:text-[36px] md:text-[40px]">
            Projects That Grow Strong Communities
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-cream-200/80">
            We support landscaping and development projects across Oman, partnering with government authorities, master developers, luxury hospitality groups and EPC contractors.
          </p>
        </div>

        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:pb-0 reveal-on-scroll delay-100">
          {projects.map((p) => (
            <div
              key={p.name}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-forest-900/60 border border-white/10 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-emerald-400/40 min-w-[75vw] snap-center shrink-0 sm:min-w-0 sm:w-auto"
            >
              <div>
                {/* Real Project Photo */}
                <div className="relative h-40 sm:h-auto sm:aspect-[4/3] w-full overflow-hidden bg-forest-950">
                  <Image
                    src={p.image}
                    alt={`${p.name} landscape supply in Oman`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-black/20" />

                  {/* Tag */}
                  <div className="absolute top-3 left-3 rounded-full bg-forest-950/80 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-white/15">
                    {p.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-[15.5px] font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {p.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-[11.5px] font-semibold text-emerald-400">
                    <MapPin className="h-3 w-3" />
                    {p.location}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-cream-200/75">
                    {p.desc}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] font-medium text-cream-200/50">
                  Turnkey Botanical Supply
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-white transition-transform group-hover:translate-x-1 group-hover:bg-emerald-500 group-hover:text-forest-950">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center reveal-on-scroll delay-200">
          <a
            href="#quote"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/25 hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            Submit Project BOQ
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
