import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import Placeholder from "./Placeholder";

const plants = [
  { name: "Date Palm", latin: "Phoenix dactylifera", palette: "forest", image: "/images/hero_oman_garden.webp", trait: "Gulf Native Icon" },
  { name: "Bougainvillea", latin: "Bougainvillea spectabilis", palette: "bloom", image: "/images/indoor-plats/20200819_191133.webp", trait: "Desert Sun Hardy" },
  { name: "Dracaena Marginata", latin: "Dracaena marginata", palette: "clay", image: "/images/indoor-plats/5-Dracaena margenta 3pp 120cm.webp", trait: "Architectural 120cm" },
  { name: "Snake Plant", latin: "Sansevieria trifasciata", palette: "moss", image: "/images/indoor-plats/IMG20240730095406.webp", trait: "AC & Low Light Star" },
  { name: "Ficus Benjamina", latin: "Ficus benjamina", palette: "bloom", image: "/images/indoor-plats/10-Ficus benjamina 110-120cm.webp", trait: "Standard Topiary" },
  { name: "Money Plant Totem", latin: "Epipremnum aureum", palette: "forest", image: "/images/indoor-plats/7-Money plant 120cm.webp", trait: "Coir Moss Pole" },
];

export default function PopularPlants() {
  return (
    <section className="bg-cream-100 py-20 md:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-lg text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-forest-700 mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Most In-Demand
          </div>
          <h2 className="font-display text-3xl font-medium text-forest-950 md:text-[36px]">
            Popular Plants at Our Nursery
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-forest-900/65">
            Hardened and proven botanical varieties frequently requested for homes, commercial complexes, and public spaces in Oman.
          </p>
        </div>

        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 sm:grid sm:overflow-visible sm:snap-none sm:grid-cols-3 md:grid-cols-6 reveal-on-scroll delay-100 sm:pb-0">
          {plants.map((plant) => (
            <div key={plant.name} className="group flex flex-col gap-2.5 min-w-[70vw] snap-center shrink-0 sm:min-w-0 sm:w-auto">
              <div className="relative overflow-hidden rounded-2xl shadow-sm ring-1 ring-forest-900/10 transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <Placeholder
                  src={plant.image}
                  palette={plant.palette}
                  className="aspect-square w-full"
                  alt={plant.name}
                />
                <div className="absolute top-2 left-2 rounded-full bg-forest-950/70 backdrop-blur-sm px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300 border border-white/10">
                  {plant.trait}
                </div>
              </div>

              <div>
                <h3 className="text-[14px] font-bold text-forest-950 group-hover:text-forest-700 transition-colors">
                  {plant.name}
                </h3>
                <p className="script-text text-[12px] text-forest-900/60 italic">
                  {plant.latin}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center reveal-on-scroll delay-200">
          <a
            href="#categories"
            className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
          >
            View All Nursery Categories
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
