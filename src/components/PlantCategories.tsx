"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  TreePalm,
  Flower,
  Home,
  Flower2,
  Apple,
  Trees,
  Sun,
  Package,
  Sparkles,
  ChevronDown,
  CheckCircle2,
} from "lucide-react";

export interface SpeciesItem {
  name: string;
  scientific?: string;
  reason: string;
}

export interface CategoryData {
  id: string;
  title: string;
  benefit: string;
  icon: typeof TreePalm;
  image: string;
  tag: string;
  alt: string;
  species: SpeciesItem[];
  seasonNote?: string;
}

export const plantCategoriesData: CategoryData[] = [
  {
    id: "palms",
    title: "Palms",
    benefit:
      "The backbone of Gulf landscaping, from the traditional date palm to ornamental varieties for entrances and commercial projects.",
    icon: TreePalm,
    image: "/images/hero_oman_garden.webp",
    tag: "6 Featured Species",
    alt: "Palms available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Date Palm",
        scientific: "Phoenix dactylifera",
        reason: "The traditional and most climate-proven choice in the region",
      },
      {
        name: "Pygmy Date Palm",
        scientific: "Phoenix roebelenii",
        reason: "Compact, ideal for entrances and smaller gardens",
      },
      {
        name: "Washingtonia Palm",
        scientific: "Washingtonia robusta",
        reason: "Fast-growing, strong height statement",
      },
      {
        name: "Areca Palm",
        scientific: "Dypsis lutescens",
        reason: "Softer, clustering form for a lusher look",
      },
      {
        name: "Bismarck Palm",
        scientific: "Bismarckia nobilis",
        reason: "Striking silver-blue foliage for a feature planting",
      },
      {
        name: "Foxtail Palm",
        scientific: "Wodyetia bifurcata",
        reason: "A more contemporary palm silhouette",
      },
    ],
  },
  {
    id: "ornamental-plants",
    title: "Ornamental Plants",
    benefit:
      "Structural and feature plants for entrances, boundaries and landscaped beds, selected for reliable performance in heat and low humidity.",
    icon: Flower,
    image: "/images/indoor-plats/10-Ficus benjamina 110-120cm.webp",
    tag: "7 Nursery Varieties",
    alt: "Ornamental plants available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Ficus benjamina (Standard Form)",
        scientific: "Ficus benjamina",
        reason: "Dense, clean lollipop standard topiary for formal entrances (110-120cm)",
      },
      {
        name: "Bougainvillea",
        scientific: "Bougainvillea spectabilis",
        reason: "High heat color that holds up in full 45°C sun with minimal water",
      },
      {
        name: "Croton 'Petra' & 'Gold Dust'",
        scientific: "Codiaeum variegatum",
        reason: "Fiery red, gold and orange hardened foliage for semi-shade verandas",
      },
      {
        name: "Red Ti Plant / Cordyline",
        scientific: "Cordyline fruticosa",
        reason: "Striking ruby and magenta architectural foliage clusters",
      },
      {
        name: "Conocarpus",
        scientific: "Conocarpus lancifolius",
        reason: "The standard Gulf hedging and boundary screening tree",
      },
      {
        name: "Neem",
        scientific: "Azadirachta indica",
        reason: "Hardy shade tree with long track record in arid climates",
      },
    ],
  },
  {
    id: "indoor-plants",
    title: "Indoor Plants",
    benefit:
      "Low-maintenance greenery for homes, offices, hotels and reception areas, chosen for tolerance of air-conditioned interiors.",
    icon: Home,
    image: "/images/indoor-plats/5-Dracaena margenta 3pp 120cm.webp",
    tag: "48 Nursery Varieties",
    alt: "Indoor plants available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Dracaena Varieties (Marginata, Warneckii, Lemon Lime, Massangeana)",
        scientific: "Dracaena spp. (120cm 3pp)",
        reason: "Architectural tiered canes with air-purifying qualities for AC interiors",
      },
      {
        name: "Money Plant / Golden Pothos",
        scientific: "Epipremnum aureum (80cm, 100cm, 120cm)",
        reason: "Trained on natural coir moss poles with large tropical leaves",
      },
      {
        name: "Snake Plant",
        scientific: "Sansevieria trifasciata 'Laurentii'",
        reason: "Near-indestructible, tolerates low light, AC drafts, and irregular watering",
      },
      {
        name: "Peace Lily",
        scientific: "Spathiphyllum wallisii & 'Domino'",
        reason: "Glossy deep green foliage with pure white flowering spathes",
      },
      {
        name: "Dieffenbachia (Dumb Cane)",
        scientific: "Dieffenbachia seguine 'Tropic Snow'",
        reason: "Broad variegated paddle leaves for commanding room statements",
      },
      {
        name: "Boston Fern",
        scientific: "Nephrolepis exaltata",
        reason: "Cascading lush feathery fronds, natural room humidity balancer",
      },
    ],
  },
  {
    id: "flowering-plants",
    title: "Flowering Plants",
    benefit:
      "Colour for gardens, planters and seasonal displays, from hardy Gulf performers to more delicate flowering varieties.",
    icon: Flower2,
    image: "/images/indoor-plats/IMG20251111132206.webp",
    tag: "13 Nursery Varieties",
    alt: "Flowering plants available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Red Flamingo Anthurium",
        scientific: "Anthurium andraeanum",
        reason: "Glossy scarlet waxy blooms with long flowering season indoors & shade",
      },
      {
        name: "Kalanchoe Blossfeldiana",
        scientific: "Kalanchoe blossfeldiana",
        reason: "Succulent drought-hardy clusters in vibrant yellow, red, orange and pink",
      },
      {
        name: "Phalaenopsis Moth Orchid",
        scientific: "Phalaenopsis hybrid",
        reason: "Long-lasting graceful arching sprays for luxury interior accents",
      },
      {
        name: "Potted Shrub Roses",
        scientific: "Rosa hybrid ('Peach Glow')",
        reason: "Continuous fragrant blooms suited for sunny terraces and containers",
      },
      {
        name: "Ixora / Flame of the Woods",
        scientific: "Ixora coccinea",
        reason: "Compact, dense scarlet flower clusters for borders and planters",
      },
      {
        name: "Bougainvillea",
        scientific: "Bougainvillea spectabilis",
        reason: "The most reliable year-round flowering performance in Gulf heat",
      },
    ],
  },
  {
    id: "fruit-plants",
    title: "Fruit Plants",
    benefit:
      "Fruiting trees and shrubs for home gardens and small orchards, suited to Oman’s growing conditions with appropriate irrigation.",
    icon: Apple,
    image: "/images/space_villa_garden.webp",
    tag: "Orchard & Garden",
    alt: "Fruit plants available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Date Palm",
        scientific: "Fruiting varieties (Khalas, Fard, etc.)",
        reason: "The traditional choice, doubles as a landscape feature",
      },
      {
        name: "Mango",
        scientific: "Mangifera indica",
        reason: "Well-suited with consistent irrigation",
      },
      {
        name: "Lemon & Lime",
        scientific: "Citrus aurantiifolia",
        reason: "Compact, productive, good for home gardens",
      },
      {
        name: "Pomegranate",
        scientific: "Punica granatum",
        reason: "Tolerant of heat once established",
      },
      {
        name: "Guava",
        scientific: "Psidium guajava",
        reason: "Fast-fruiting, reliable in home garden conditions",
      },
      {
        name: "Fig",
        scientific: "Ficus carica",
        reason: "Low-water once mature, good for smaller spaces",
      },
    ],
  },
  {
    id: "shrubs-groundcovers",
    title: "Shrubs & Groundcovers",
    benefit:
      "Filler and border planting for beds, boundaries and low-maintenance landscaped areas.",
    icon: Trees,
    image: "/images/indoor-plats/IMG_20201013_104511.webp",
    tag: "4 Nursery Varieties",
    alt: "Shrubs and groundcovers available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "English Ivy",
        scientific: "Hedera helix",
        reason: "Dense green trailing groundcover and vertical climber",
      },
      {
        name: "Madagascar Periwinkle (Vinca)",
        scientific: "Catharanthus roseus",
        reason: "Survives intense 45°C summer heat with constant red & white flowers",
      },
      {
        name: "Variegated Duranta Hedge",
        scientific: "Duranta erecta 'Variegata'",
        reason: "Fast-growing structural hedging with golden-green leaf edges",
      },
      {
        name: "Tradescantia / Wandering Dude",
        scientific: "Tradescantia zebrina",
        reason: "Striped silver-purple groundcover creating lush weed-suppressing carpet",
      },
    ],
  },
  {
    id: "seasonal-plants",
    title: "Seasonal Plants",
    benefit:
      "Bedding and colour plants for the cooler growing months, refreshed seasonally for gardens and events.",
    icon: Sun,
    image: "/images/indoor-plats/IMG_20210319_103935.webp",
    tag: "15 Nursery Varieties",
    alt: "Seasonal plants available at Wadi Al Lawami nursery, Oman",
    seasonNote: "Stocked roughly October to March in this climate for optimal flowering.",
    species: [
      {
        name: "Marigold (Tagetes)",
        scientific: "Tagetes erecta / patula",
        reason: "Bright golden orange mass bedding, naturally pest-repelling",
      },
      {
        name: "Chrysanthemum (Mixed Colours)",
        scientific: "Chrysanthemum morifolium",
        reason: "Rich autumn/winter bedding in yellow, purple, crimson and bronze",
      },
      {
        name: "Poinsettia (Red & White)",
        scientific: "Euphorbia pulcherrima",
        reason: "Lush greenhouse crops cultivated for holiday and winter seasons",
      },
      {
        name: "Hyacinth Bulbs",
        scientific: "Hyacinthus orientalis",
        reason: "Fragrant purple flowering potted bulbs for spring displays",
      },
      {
        name: "Mixed Annual Bedding (Petunia, Zinnia)",
        scientific: "Mixed bedding cultivars",
        reason: "Vibrant borders for cooler month villa gardens and municipal spaces",
      },
    ],
  },
  {
    id: "other-nursery-stock",
    title: "Cacti & Nursery Stock",
    benefit:
      "Specialty desert succulents, grafted moon cacti, and propagation rootstock supplied to order.",
    icon: Package,
    image: "/images/indoor-plats/20200913_181736.webp",
    tag: "8 Specialty Batches",
    alt: "Other nursery stock available at Wadi Al Lawami nursery, Oman",
    species: [
      {
        name: "Grafted Colorful Moon Cacti",
        scientific: "Gymnocalycium mihanovichii",
        reason: "Striking neon red, yellow and orange globes with minimal water need",
      },
      {
        name: "Golden Barrel Cactus",
        scientific: "Echinocactus grusonii",
        reason: "Spherical architectural desert specimens with defensive golden spines",
      },
      {
        name: "Haworthia & Rosette Succulents",
        scientific: "Haworthia / Echeveria",
        reason: "Compact architectural forms for rockeries and modern dish gardens",
      },
      {
        name: "Rooted Propagation Cuttings",
        scientific: "Commercial Rootstock",
        reason: "Fabric-wrapped and bench-propagated young stock ready for scaling",
      },
    ],
  },
];

export default function PlantCategories() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleEnquiry = (categoryName: string) => {
    // Set custom event or anchor with hash so the enquiry form picks it up
    window.location.hash = "enquiry";
    const selectEl = document.getElementById("nursery-category-select") as HTMLSelectElement | null;
    if (selectEl) {
      // Find matching option
      for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].text.toLowerCase().includes(categoryName.toLowerCase())) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    }
  };

  return (
    <section id="categories" className="bg-cream-100 py-16 md:py-20">
      <div className="container-page">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-700 mb-2.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Horticultural Catalog
          </div>
          <h2 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl md:text-[36px]">
            Plant Categories
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-forest-900/70">
            Eight plant categories, all grown or hardened on our own site for Oman’s climate. Naming actual species and their regional resilience.
          </p>
        </div>

        {/* 8 Categories Grid - 3 Column Layout */}
        <div className="mt-12 flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-4 pb-4 md:grid md:overflow-visible md:snap-none md:gap-6 md:grid-cols-2 lg:grid-cols-3 reveal-on-scroll delay-100">
          {plantCategoriesData.map((cat) => {
            const Icon = cat.icon;
            const isExpanded = expandedId === cat.id;

            return (
              <div
                key={cat.id}
                id={cat.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-white border border-forest-900/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 min-w-[85vw] snap-center shrink-0 md:min-w-0 md:w-auto"
              >
                <div>
                  {/* Photo Banner with Tag */}
                  <div className="relative h-40 sm:h-auto sm:aspect-[16/9] w-full overflow-hidden bg-forest-950">
                    <Image
                      src={cat.image}
                      alt={cat.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />

                    {/* Floating Header Inside Image */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 rounded-full bg-forest-950/85 backdrop-blur-md px-2.5 py-0.5 text-[10.5px] font-bold text-cream-100 border border-white/15">
                        <Icon className="h-3 w-3 text-emerald-400" />
                        <span>{cat.tag}</span>
                      </div>
                    </div>

                    <div className="absolute bottom-3 left-3.5 right-3.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5">
                    <p className="text-[13px] leading-relaxed text-forest-900/80 font-medium">
                      {cat.benefit}
                    </p>

                    {cat.seasonNote && (
                      <div className="mt-3 rounded-lg bg-emerald-50 border border-emerald-200/60 p-2.5 text-[12px] text-emerald-900">
                        <span className="font-bold">Season Window:</span> {cat.seasonNote}
                      </div>
                    )}

                    {/* Named Species List */}
                    <div className="mt-5">
                      <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-forest-700/80 mb-2.5">
                        Named Species &amp; Regional Performance:
                      </p>
                      <div className="space-y-2">
                        {cat.species.slice(0, isExpanded ? undefined : 3).map((s, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-cream-100/70 p-3 border border-forest-900/5 text-[12.5px] transition-colors hover:bg-cream-100"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-bold text-forest-950">
                                {s.name}
                              </span>
                              {s.scientific && (
                                <span className="text-[11px] italic text-forest-900/60">
                                  {s.scientific}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-[12px] text-forest-900/75 flex items-start gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{s.reason}</span>
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Expand / Collapse All Species */}
                      {cat.species.length > 3 && (
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : cat.id)}
                          className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-bold text-forest-700 hover:text-emerald-700 transition-colors"
                        >
                          <span>{isExpanded ? "Show fewer species" : `View all ${cat.species.length} species`}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-4 sm:p-5 pt-3 border-t border-forest-900/8 bg-cream-50/60 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-[11.5px] text-forest-900/65 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Grown &amp; hardened in Oman
                    </span>
                    <span className="text-emerald-800 font-semibold text-[11px]">Seasonal Stock</span>
                  </div>
                  <a
                    href="#enquiry"
                    onClick={() => handleEnquiry(cat.title)}
                    className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 py-2.5 px-4 text-[13px] font-bold text-white shadow-xs transition-all duration-200 hover:bg-forest-700 hover:shadow-md active:scale-[0.99]"
                  >
                    <span>View Availability</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1 text-emerald-300" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
