import Link from "next/link";
import { ArrowRight, TreePalm, Flower, Home, Flower2, Apple, Trees, Sun, Package } from "lucide-react";
import Placeholder from "./Placeholder";

const stock = [
  { label: "Palms & Trees", icon: TreePalm, palette: "forest", image: "/images/hero_oman_garden.webp" },
  { label: "Ornamental Plants", icon: Flower, palette: "bloom", image: "/images/category_pots.webp" },
  { label: "Indoor Foliage", icon: Home, palette: "moss", image: "/images/space_indoor_sanctuary.webp" },
  { label: "Greenhouse Canopy", icon: Flower2, palette: "bloom", image: "/images/nursery_greenhouse.webp" },
  { label: "Fruit & Olive Trees", icon: Apple, palette: "clay", image: "/images/space_villa_garden.webp" },
  { label: "Balcony Greenery", icon: Trees, palette: "moss", image: "/images/space_balcony_oasis.webp" },
  { label: "Propagation & Seeds", icon: Sun, palette: "sand", image: "/images/category_seeds.webp" },
  { label: "Soils & Substrates", icon: Package, palette: "soil", image: "/images/category_soil.webp" },
];

export default function NurseryGallery() {
  return (
    <section id="nursery" className="bg-cream-200/80 py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-center lg:gap-16">
        <div className="reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/10 px-3.5 py-1.5 border border-forest-900/10 mb-3">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-forest-800">
              On-Site Production
            </span>
          </div>

          <h2 className="font-display text-[28px] font-medium leading-[1.15] text-forest-950 md:text-[36px]">
            From Palms to Propagation Trays.
          </h2>
          <p className="mt-4 text-[15px] font-semibold text-forest-900 bg-red-600">
            Grown, not just stocked.
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/70">
            Eight nursery categories, with plants grown or hardened for
            Oman&apos;s climate. Stock changes with the seasons, so browse what
            interests you and enquire with our team to confirm current
            availability.
          </p>
          <Link
            href="/nursery"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest-700 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
          >
            Explore the Nursery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 reveal-on-scroll delay-100">
          {stock.map((item) => (
            <Link
              key={item.label}
              href="/nursery"
              className="group block overflow-hidden rounded-2xl shadow-sm ring-1 ring-forest-900/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <Placeholder
                src={item.image}
                icon={item.icon}
                label={item.label}
                palette={item.palette}
                className="aspect-square rounded-2xl"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
