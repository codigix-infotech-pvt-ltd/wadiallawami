import Link from "next/link";
import { ArrowRight, Amphora, Sprout, Shovel, Droplet, Wrench } from "lucide-react";
import Placeholder from "./Placeholder";

const categories = [
  {
    title: "Pots & Planters",
    desc: "From balcony-sized to entrance statement pieces, in materials that won't crack in the sun.",
    icon: Amphora,
    palette: "clay",
    href: "/products/pots-planters",
    image: "/images/category_pots.webp",
  },
  {
    title: "Seeds & Propagation",
    desc: "Everything to start from scratch, for growers who like doing it the proper way.",
    icon: Sprout,
    palette: "sand",
    href: "/products/seeds-propagation",
    image: "/images/category_seeds.webp",
  },
  {
    title: "Soil & Growing Media",
    desc: "The difference between a plant that survives and one that thrives, starts here.",
    icon: Shovel,
    palette: "soil",
    href: "/products/soil-growing-media",
    image: "/images/category_soil.webp",
  },
  {
    title: "Watering & Irrigation",
    desc: "Water efficiently in a climate where every litre counts.",
    icon: Droplet,
    palette: "water",
    href: "/products/watering-irrigation",
    image: "/images/category_irrigation.webp",
  },
  {
    title: "Garden Care & Tools",
    desc: "The unglamorous essentials that keep everything above alive.",
    icon: Wrench,
    palette: "forest",
    href: "/products/garden-care-tools",
    image: "/images/category_tools.webp",
  },
];

export default function CategoryGrid() {
  return (
    <section id="products" className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            Grown for Harsh Climates, Supplied Across the Region
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            Plants That Are Already Used to High Climatic Conditions.
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-forest-900/65">
            Heat, salinity, water scarcity and intense sun aren&apos;t unique
            to one country, they define growing conditions across most of
            the Gulf and much of South and West Asia. Everything we supply,
            from palms to potting mix, is chosen and grown to handle exactly
            that, so what you plant has a real chance of surviving well
            beyond its first season, wherever in the region it&apos;s
            planted.
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/65">
            Whatever you&apos;re working on, and wherever you&apos;re
            working on it, a balcony, an entrance, a full villa garden or a
            regional project, start with the goal and we&apos;ll help you
            find what gets you there.
          </p>
        </div>

        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 reveal-on-scroll delay-100 sm:pb-0">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-forest-900/10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 min-w-[70vw] snap-center shrink-0 sm:min-w-0 sm:w-auto"
            >
              <Placeholder
                src={cat.image}
                icon={cat.icon}
                palette={cat.palette}
                className="h-40 sm:h-auto sm:aspect-[4/3] w-full"
                alt={`${cat.title} available at Wadi Al Lawami garden supplies Oman`}
              />
              <div className="flex items-center justify-between gap-2 p-4">
                <h3 className="text-[14.5px] font-semibold text-forest-950 group-hover:text-forest-700 transition-colors">
                  {cat.title}
                </h3>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-700 text-white transition-transform duration-200 group-hover:translate-x-1 group-hover:bg-forest-800 shadow-sm">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center reveal-on-scroll delay-200">
          <Link
            href="/products/pots-planters"
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
          >
            Explore All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
