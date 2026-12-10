"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Search,
  Sparkles,
  SlidersHorizontal,
  Home,
  Sun,
  Flower2,
  Trees,
  Package,
  Leaf,
  Layers,
  Store,
  Maximize2,
  X,
  MessageCircle,
  CheckCircle2,
  Info,
  ChevronRight,
  ArrowRight,
  Eye,
  Tag,
} from "lucide-react";
import {
  nurseryPhotoStock,
  nurseryCategories,
  type NurseryPhotoItem,
} from "@/lib/nurseryStock";
import { siteContact } from "@/lib/siteContact";
import GoogleTranslate from "@/components/GoogleTranslate";

const PREVIEW_COUNT = 5;

const categoryIcons: Record<string, typeof Home> = {
  all: Layers,
  "indoor-plants": Home,
  "seasonal-plants": Sun,
  "flowering-plants": Flower2,
  "ornamental-plants": Trees,
  "other-stock": Package,
  "shrubs-groundcovers": Leaf,
  "propagation-stock": Sparkles,
  "facility-display": Store,
};

function PlantCardImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [error, setError] = useState(false);
  const fallback = "/images/about_heritage_nursery.webp";

  return (
    <Image
      src={error ? fallback : src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => setError(true)}
    />
  );
}

export default function IndoorPlantsGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyPreLabelled, setOnlyPreLabelled] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState<NurseryPhotoItem | null>(null);
  
  // Filtered plants
  const filteredPlants = useMemo(() => {
    return nurseryPhotoStock.filter((plant) => {
      const matchesCategory =
        activeCategory === "all" || plant.category === activeCategory;

      const matchesSearch =
        searchQuery.trim() === "" ||
        plant.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.species.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (plant.scientific &&
          plant.scientific.toLowerCase().includes(searchQuery.toLowerCase())) ||
        plant.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
        plant.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesPreLabelled = !onlyPreLabelled || plant.isPreLabelled;

      return matchesCategory && matchesSearch && matchesPreLabelled;
    });
  }, [activeCategory, searchQuery, onlyPreLabelled]);

  // Only the first PREVIEW_COUNT cards are shown; "Show More" opens the category PDF.
  // While searching / filtering, show every match so results are not hidden.
  const isFiltering = searchQuery.trim() !== "" || onlyPreLabelled;
  const visiblePlants = useMemo(
    () => (isFiltering ? filteredPlants : filteredPlants.slice(0, PREVIEW_COUNT)),
    [filteredPlants, isFiltering]
  );

  const activeCategoryInfo = nurseryCategories.find((c) => c.id === activeCategory);
  const catalogPdf = activeCategoryInfo?.pdf;

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
  };

  const getWhatsAppHrefForPlant = (plant: NurseryPhotoItem) => {
    const text = encodeURIComponent(
      `Hello Wadi Al Lawami Nursery! I am interested in inquiring about "${plant.title}" (${plant.species}${
        plant.sizeOrForm ? ` - ${plant.sizeOrForm}` : ""
      }) from your Nursery Photo Set (Ref: ${plant.file}). Could you share current availability and pricing?`
    );
    const phoneNum = (siteContact.whatsappSalesNumber || siteContact.phoneSales || "96899259467").replace(/\D/g, "");
    return `https://wa.me/${phoneNum}?text=${text}`;
  };

  return (
    <section id="indoor-plants" className="bg-cream-100 py-16 md:py-24 border-t border-forest-900/10">
      <div className="container-page">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-forest-700 mb-3.5 border border-forest-900/10">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            Actual Nursery Photography · 96 Identified Varieties
          </div>
          <h2 className="font-display text-3xl font-bold text-forest-950 sm:text-4xl md:text-[42px] leading-tight">
            Indoor Plants &amp; Nursery Stock Gallery
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-forest-900/75 max-w-2xl mx-auto">
            Browse our full catalog of climate-acclimatized indoor foliage, seasonal bedding, flowering specimens, and ornamental stock photographed directly at our nursery facilities.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-10 rounded-2xl bg-white p-4 sm:p-5 shadow-md border border-forest-900/10 reveal-on-scroll delay-100">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Search Input and Translate */}
            <div className="relative flex-1 flex items-center gap-2 max-w-xl">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-900/40" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Search plants by name, species (e.g. Dracaena, Snake Plant, Peace Lily, Marigold)..."
                  className="w-full rounded-xl bg-cream-50/70 py-2.5 pl-10 pr-4 text-sm text-forest-950 placeholder-forest-900/40 border border-forest-900/10 transition-colors focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-forest-900/50 hover:text-forest-900"
                  >
                    Clear
                  </button>
                )}
              </div>
              <GoogleTranslate isSolid={true} id="google_translate_gallery" />
            </div>

            {/* Quick Toggle for Pre-labelled */}
            <div className="flex items-center gap-3 self-end md:self-auto">
              <button
                type="button"
                onClick={() => {
                  setOnlyPreLabelled(!onlyPreLabelled);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all border ${
                  onlyPreLabelled
                    ? "bg-forest-800 text-white border-forest-800 shadow-sm"
                    : "bg-cream-50 text-forest-900/80 border-forest-900/15 hover:bg-cream-100"
                }`}
              >
                <Tag className="h-3.5 w-3.5 text-emerald-400" />
                <span>Pre-labelled Sized Stock</span>
              </button>

              <div className="text-xs font-bold text-forest-900/70 bg-forest-800/10 px-3 py-2 rounded-xl">
                Showing <span className="text-forest-950 font-black">{filteredPlants.length}</span> plants
              </div>
            </div>
          </div>

          {/* Category Tabs Strip */}
          <div className="mt-4 flex overflow-x-auto pb-2 scrollbar-none gap-2 border-t border-forest-900/5 pt-3.5">
            {nurseryCategories.map((cat) => {
              const Icon = categoryIcons[cat.id] || Layers;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-600 text-white shadow-sm ring-1 ring-emerald-700"
                      : "bg-cream-50/80 text-forest-900/80 hover:bg-cream-100 hover:text-forest-950 border border-forest-900/5"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-white" : "text-emerald-700"}`} />
                  <span>{cat.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10.5px] font-black ${
                      isActive ? "bg-white/25 text-white" : "bg-forest-800/10 text-forest-800"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Plants Grid */}
        {filteredPlants.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-white p-12 text-center border border-forest-900/10 shadow-sm">
            <Info className="mx-auto h-12 w-12 text-forest-900/30 mb-3" />
            <h3 className="font-display text-xl font-bold text-forest-950">
              No matching plants found
            </h3>
            <p className="mt-2 text-sm text-forest-900/70">
              Try adjusting your search query or reset category filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
                setOnlyPreLabelled(false);
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-2.5 text-xs font-bold text-white hover:bg-forest-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 reveal-on-scroll delay-150">
            {visiblePlants.map((plant) => (
              <div
                key={plant.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-forest-900/10 shadow-xs transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 cursor-pointer"
                onClick={() => setSelectedPlant(plant)}
              >
                <div>
                  {/* Plant Photo */}
                  <div className="relative aspect-square w-full overflow-hidden bg-forest-950">
                    <PlantCardImage
                      src={plant.image}
                      alt={plant.title}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 16vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Top badges */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                      <span className="rounded-md bg-forest-950/80 backdrop-blur-sm px-2 py-0.5 text-[9.5px] font-bold text-emerald-300 border border-white/10">
                        {plant.categoryLabel}
                      </span>
                      {plant.sizeOrForm && (
                        <span className="rounded-md bg-emerald-600/90 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-bold text-white shadow-xs">
                          {plant.sizeOrForm}
                        </span>
                      )}
                    </div>

                    {/* Hover Preview Icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <div className="rounded-full bg-forest-950/80 p-2.5 text-white backdrop-blur-md border border-white/20 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                        <Maximize2 className="h-4 w-4 text-emerald-400" />
                      </div>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-3.5">
                    <h3 className="font-display text-[14px] font-bold text-forest-950 leading-snug group-hover:text-emerald-700 transition-colors line-clamp-1">
                      {plant.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] font-medium italic text-forest-900/60 line-clamp-1">
                      {plant.species}
                    </p>

                    <p className="mt-2 text-[11.5px] text-forest-900/75 leading-relaxed line-clamp-2 bg-cream-50/80 rounded-lg p-1.5 border border-forest-900/5">
                      {plant.notes}
                    </p>
                  </div>
                </div>

                {/* Footer Link */}
                <div className="p-3.5 pt-0">
                  <div className="flex items-center justify-between pt-2 border-t border-forest-900/5 text-[11px] font-bold text-emerald-700">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3 w-3" /> View Details
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Show More -> opens the category PDF catalogue */}
        {!isFiltering && catalogPdf && filteredPlants.length > PREVIEW_COUNT && (
          <div className="mt-10 text-center">
            <a
              href={catalogPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-forest-700 hover:scale-[1.02] active:scale-95"
            >
              <span>
                Explore More — {activeCategoryInfo?.label} ({filteredPlants.length - PREVIEW_COUNT} more, PDF)
              </span>
              <ArrowRight className="h-4 w-4 text-emerald-300" />
            </a>
          </div>
        )}
      </div>

      {/* =========================================================
          HIGH RESOLUTION MODAL / LIGHTBOX PREVIEW DIALOG
          ========================================================= */}
      {selectedPlant && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/80 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedPlant(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-white/20 flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedPlant(null)}
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-full bg-forest-950/70 text-white backdrop-blur-md border border-white/20 hover:bg-forest-950 transition"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left: High-Res Photo */}
            <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto min-h-[320px] md:min-h-[500px] bg-forest-950">
              <PlantCardImage
                src={selectedPlant.image}
                alt={selectedPlant.title}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain md:object-cover"
                priority
              />
              <div className="absolute bottom-3 left-3 rounded-md bg-forest-950/80 backdrop-blur-sm px-2.5 py-1 text-[11px] font-bold text-emerald-300 border border-white/10">
                Photo Ref: {selectedPlant.file}
              </div>
            </div>

            {/* Right: Botanical Info & Action */}
            <div className="flex w-full md:w-1/2 flex-col justify-between p-6 sm:p-8 overflow-y-auto bg-white">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-forest-800 mb-3">
                  <Sparkles className="h-3 w-3 text-emerald-600" />
                  {selectedPlant.categoryLabel}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-forest-950 leading-tight">
                  {selectedPlant.title}
                </h3>

                <p className="mt-1 text-sm font-medium italic text-forest-900/70">
                  {selectedPlant.species}
                </p>

                {selectedPlant.scientific && (
                  <p className="text-xs text-emerald-800 font-semibold mt-0.5">
                    Botanical: {selectedPlant.scientific}
                  </p>
                )}

                <div className="mt-5 space-y-3 rounded-2xl bg-cream-100/70 p-4 border border-forest-900/5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-forest-900/60 block">
                      Nursery Status &amp; Description:
                    </span>
                    <p className="mt-1 text-[13.5px] text-forest-950 leading-relaxed font-medium">
                      {selectedPlant.notes}
                    </p>
                  </div>

                  {selectedPlant.sizeOrForm && (
                    <div className="pt-2 border-t border-forest-900/5 flex items-center justify-between">
                      <span className="text-xs font-bold text-forest-900/70">Form / Specimen Size:</span>
                      <span className="rounded-lg bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">
                        {selectedPlant.sizeOrForm}
                      </span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {selectedPlant.tags && selectedPlant.tags.length > 0 && (
                  <div className="mt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-forest-900/60 mb-1.5 block">
                      Resilience &amp; Characteristics:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedPlant.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-forest-900 border border-forest-900/10 shadow-2xs"
                        >
                          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 border-t border-forest-900/10 flex flex-col gap-2.5">
                <a
                  href={getWhatsAppHrefForPlant(selectedPlant)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 px-5 text-sm font-bold text-white shadow-md transition-all hover:bg-emerald-500 hover:shadow-lg active:scale-98"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire Availability on WhatsApp</span>
                </a>

                <a
                  href="#enquiry"
                  onClick={() => {
                    setSelectedPlant(null);
                    const el = document.getElementById("nursery-category-select") as HTMLSelectElement | null;
                    if (el) {
                      for (let i = 0; i < el.options.length; i++) {
                        if (
                          el.options[i].text
                            .toLowerCase()
                            .includes(selectedPlant.categoryLabel.toLowerCase())
                        ) {
                          el.selectedIndex = i;
                          break;
                        }
                      }
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900/5 py-2.5 px-4 text-xs font-bold text-forest-900 transition hover:bg-forest-900/10"
                >
                  <span>Request Written Nursery Quote</span>
                  <ArrowRight className="h-3.5 w-3.5 text-forest-700" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
