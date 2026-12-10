"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Globe2,
  ShieldCheck,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { suppliers, supplierCategories } from "@/lib/suppliers";

export default function SupplierPartners() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isPaused, setIsPaused] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredSuppliers =
    activeCategory === "All"
      ? suppliers
      : suppliers.filter((s) => s.category === activeCategory);

  const checkScrollability = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  // Continuous Auto-Slide Timer
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        // If near end, loop back to the start smoothly
        if (scrollLeft + clientWidth >= scrollWidth - 30) {
          scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          scrollRef.current.scrollBy({ left: 330, behavior: "smooth" });
        }
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused, filteredSuppliers, activeCategory]);

  useEffect(() => {
    checkScrollability();
  }, [filteredSuppliers, activeCategory]);

  const handleManualScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -330 : 330;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section
      id="suppliers"
      className="relative overflow-hidden bg-[#FAF7F0] py-20 md:py-28 border-y border-forest-900/10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Background Ambience */}
      <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-emerald-600/[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-amber-600/[0.03] blur-3xl pointer-events-none" />

      <div className="container-page relative z-10">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-4">
          <div className="max-w-2xl reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full bg-forest-900/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-forest-800 border border-forest-900/10 shadow-2xs">
              <Globe2 className="h-3.5 w-3.5 text-emerald-700" />
              <span>Global Supply Network</span>
            </div>

            <h2 className="mt-3.5 font-display text-3xl font-medium tracking-tight text-forest-950 sm:text-4xl md:text-[42px] leading-[1.15]">
              Sourced From Trusted Growers Worldwide
            </h2>

            <p className="mt-3 text-[14.5px] sm:text-[15px] leading-relaxed text-forest-900/75">
              From Dutch and Danish growing media to Indian seed houses and European pot manufacturers, we partner with verified, accredited leaders across the globe.
            </p>
          </div>

          {/* Controls: Auto-Slide Status + Arrows */}
          <div className="hidden sm:flex items-center gap-3 shrink-0 self-end">
            {/* Auto-Slide Indicator / Toggle Button */}
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-semibold text-forest-900/80 border border-forest-900/15 shadow-2xs hover:bg-cream-200/80 transition-colors cursor-pointer"
            >
              <span
                className={`h-2 w-2 rounded-full transition-all ${
                  isPaused
                    ? "bg-amber-500"
                    : "bg-emerald-500 animate-pulse"
                }`}
              />
              <span>{isPaused ? "Paused" : "Auto-Sliding"}</span>
              {isPaused ? (
                <Play className="h-3 w-3 text-forest-700" />
              ) : (
                <Pause className="h-3 w-3 text-forest-700" />
              )}
            </button>

            {/* Navigation Arrows */}
            <button
              type="button"
              onClick={() => handleManualScroll("left")}
              disabled={!canScrollLeft}
              aria-label="Previous suppliers"
              className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-200 cursor-pointer ${
                canScrollLeft
                  ? "bg-white text-forest-950 border-forest-900/15 shadow-sm hover:bg-forest-900 hover:text-white hover:border-forest-900 hover:scale-105 active:scale-95"
                  : "bg-forest-900/5 text-forest-900/30 border-transparent cursor-not-allowed"
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleManualScroll("right")}
              disabled={!canScrollRight}
              aria-label="Next suppliers"
              className={`grid h-11 w-11 place-items-center rounded-full border transition-all duration-200 cursor-pointer ${
                canScrollRight
                  ? "bg-white text-forest-950 border-forest-900/15 shadow-sm hover:bg-forest-900 hover:text-white hover:border-forest-900 hover:scale-105 active:scale-95"
                  : "bg-forest-900/5 text-forest-900/30 border-transparent cursor-not-allowed"
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2 pb-2">
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
            }}
            className={`rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-200 cursor-pointer ${
              activeCategory === "All"
                ? "bg-forest-900 text-white shadow-md shadow-forest-950/20 scale-[1.02]"
                : "bg-white text-forest-900/75 border border-forest-900/10 hover:bg-cream-200/80 hover:text-forest-950"
            }`}
          >
            All Partners ({suppliers.length})
          </button>

          {supplierCategories.map((cat) => {
            const count = suppliers.filter((s) => s.category === cat).length;
            const isSelected = activeCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                }}
                className={`rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-forest-900 text-white shadow-md shadow-forest-950/20 scale-[1.02]"
                    : "bg-white text-forest-900/75 border border-forest-900/10 hover:bg-cream-200/80 hover:text-forest-950"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Continuous Slider Track */}
        <div className="relative mt-8">
          <div
            ref={scrollRef}
            onScroll={checkScrollability}
            className="scrollbar-none flex gap-5 overflow-x-auto scroll-smooth py-2 px-0.5 snap-x snap-mandatory"
          >
            {filteredSuppliers.map((s) => (
              <div
                key={s.name}
                className="group flex w-[280px] sm:w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl bg-white border border-forest-950/10 shadow-xs transition-all duration-300 hover:shadow-xl hover:border-forest-900/30 hover:-translate-y-1.5"
              >
                <div>
                  {/* Logo Frame */}
                  <div className="relative flex h-32 w-full items-center justify-center bg-[#FDFBF7] p-6 border-b border-forest-900/5 group-hover:bg-white transition-colors">
                    <div className="relative h-14 w-full flex items-center justify-center">
                      <Image
                        src={s.logo}
                        alt={`${s.name} logo - Wadi Al Lawami partner`}
                        fill
                        sizes="280px"
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Verified Mini Badge */}
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1 rounded-md bg-emerald-800/10 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      <span>Verified</span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-forest-700">
                        <MapPin className="h-3 w-3 text-emerald-600" />
                        {s.country}
                      </span>
                      <span className="text-[10px] font-medium text-forest-900/50 truncate max-w-[120px]">
                        {s.category}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-forest-950 group-hover:text-forest-700 transition-colors leading-snug">
                      {s.name}
                    </h3>

                    <p className="mt-2 text-[12.5px] leading-relaxed text-forest-900/70 line-clamp-3">
                      {s.blurb}
                    </p>
                  </div>
                </div>

                {/* Card Footer Tag */}
                <div className="px-5 pb-4 pt-2 border-t border-forest-900/5 flex items-center justify-between text-[11px] font-medium text-forest-900/60 bg-cream-100/40">
                  <span>Standard Quality Assured</span>
                  <span className="text-emerald-700 font-bold">Import Partner</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Bottom Navigation & Status Strip */}
          <div className="mt-6 flex sm:hidden items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  isPaused ? "bg-amber-500" : "bg-emerald-500 animate-pulse"
                }`}
              />
              <span className="text-xs font-semibold text-forest-900/60">
                {isPaused ? "Paused" : "Auto-sliding"} ({filteredSuppliers.length})
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleManualScroll("left")}
                disabled={!canScrollLeft}
                aria-label="Previous suppliers"
                className={`grid h-9 w-9 place-items-center rounded-full border transition-all ${
                  canScrollLeft
                    ? "bg-white text-forest-950 border-forest-900/15 shadow-sm active:scale-95"
                    : "bg-forest-900/5 text-forest-900/30 border-transparent"
                }`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleManualScroll("right")}
                disabled={!canScrollRight}
                aria-label="Next suppliers"
                className={`grid h-9 w-9 place-items-center rounded-full border transition-all ${
                  canScrollRight
                    ? "bg-white text-forest-950 border-forest-900/15 shadow-sm active:scale-95"
                    : "bg-forest-900/5 text-forest-900/30 border-transparent"
                }`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
