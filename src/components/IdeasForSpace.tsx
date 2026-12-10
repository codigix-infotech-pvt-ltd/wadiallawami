"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Calendar,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  LayoutGrid,
  Columns,
} from "lucide-react";
import { siteContact } from "@/lib/siteContact";

interface SpaceSet {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  image: string;
  ticks: string[];
  goodToKnow: string;
}

const sets: SpaceSet[] = [
  {
    id: "majlis",
    title: "The Majlis Courtyard",
    shortTitle: "Majlis Courtyard",
    tagline:
      "For the space where guests are received. Shade, fragrance and a proper welcome.",
    image: "/images/space_majlis_courtyard.jpg",
    ticks: [
      "Date Palm (Phoenix dactylifera): the centrepiece. Built for Oman's heat and the plant most linked with Omani hospitality.",
      "Arabian Jasmine (Jasminum sambac): opens in the evening and scents the seating area just as guests arrive.",
      "Lime tree (Citrus aurantiifolia), in a large pot: fruit for the kitchen and for tea. Give it afternoon shade in peak summer.",
      "Bougainvillea, trained over the entrance or a pergola: colour and shade that keeps flowering in full sun.",
      "Large terracotta or glazed planters, matched pair: to frame the majlis entrance.",
    ],
    goodToKnow:
      "Place the jasmine within reach of the seating. The scent is strongest after sunset.",
  },
  {
    id: "hedge",
    title: "Privacy Hedge and Boundary Wall",
    shortTitle: "Privacy Hedge",
    tagline:
      "Privacy for the family garden. Dense, fast growing and tough enough for full sun, wind and salty air.",
    image: "/images/space_privacy_hedge.jpg",
    ticks: [
      "Ficus nitida hedge: a dense evergreen screen that takes regular clipping well.",
      "Duranta (gold and green): fast growth and a bright hedge line that handles heat.",
      "Bougainvillea along the wall: thorny, so it also puts off climbers, and it flowers through the cooler months.",
      "Murraya paniculata (orange jasmine): a scented hedge for tighter spaces.",
      "Drip line on a timer with pine bark mulch: steady water for young hedges, and the mulch keeps roots cooler and cuts evaporation.",
    ],
    goodToKnow:
      "Plant hedges at least one metre from walls, drains and pipes so roots do not cause damage.",
  },
  {
    id: "roof",
    title: "Roof and Terrace Evening Garden",
    shortTitle: "Rooftop Terrace",
    tagline:
      "For the roof, terrace or balcony you use after sunset. Plants that take full sun, wind and very little water.",
    image: "/images/space_rooftop_garden.jpg",
    ticks: [
      "Adenium (Desert Rose): stores water in its trunk and flowers in the heat.",
      "Agave and Aloe vera: sculptural, low effort and happy on very little water.",
      "Sansevieria (Snake Plant): takes sun and neglect, ideal for corners.",
      "Plumeria (Frangipani), in a large pot: fragrant flowers for evening seating.",
      "Lightweight planters with a drip line on a timer: easy on the roof slab, and the watering happens without you.",
    ],
    goodToKnow:
      "Water at dusk or before sunrise, never in the midday sun. Use shade net over young plants from June to September.",
  },
  {
    id: "heritage",
    title: "Omani Heritage Corner",
    shortTitle: "Heritage Corner",
    tagline:
      "A corner that says where you are from. Trees and shrubs of Omani tradition around one clay pot.",
    image: "/images/space_heritage_corner.jpg",
    ticks: [
      "Frankincense (Boswellia sacra): Oman's own tree. Slow growing, and it wants sun and very little water.",
      "Sidr (Ziziphus spina-christi): a native tree with deep roots and strong drought tolerance, the tree behind Oman's sidr honey.",
      "Henna (Lawsonia inermis): the shrub behind the henna used at Omani celebrations. It loves heat.",
      "Young Date Palm: the plant of Omani hospitality, small enough for a corner.",
      "Traditional clay pot with a gravel bed: the finishing piece. The gravel keeps the base tidy and cuts water loss.",
    ],
    goodToKnow:
      "Frankincense needs sharp drainage. Water lightly and never let the pot stand in water.",
  },
  {
    id: "kitchen",
    title: "The Kitchen Garden",
    shortTitle: "Kitchen Garden",
    tagline:
      "Grow what you cook. A vegetable and herb set planned for Oman's cooler months.",
    image: "/images/space_kitchen_garden.jpg",
    ticks: [
      "Vegetable seeds (tomato, chilli, okra): choose F1 hybrid seed for yield, or open-pollinated seed if you want to save your own. Okra and chilli carry on into the heat longer than most.",
      "Herb and leaf seeds (coriander, mint, rocket, basil): quick to grow and used every day.",
      "Seed trays with peat-based seeding mix: a clean start and even germination.",
      "Large grow pots or a raised bed with potting substrate: local soil is sandy and often salty, so give the roots a proper growing medium.",
      "Shade net and drip line: 30 to 50 percent shade net from April keeps the beds going as the heat builds.",
    ],
    goodToKnow: "Sow from October to March.",
  },
];

export default function IdeasForSpace() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"featured" | "grid">("featured");

  const currentSet = sets[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? sets.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === sets.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="ideas" className="bg-cream-100 py-16 md:py-20 border-b border-forest-900/5">
      <div className="container-page">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center reveal-on-scroll">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-forest-600">
            Curation For Oman Homes
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-medium text-forest-950 md:text-[38px]">
            Ideas for Your Space
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-forest-900/80">
            Five ready-made plant and product lists, planned around Omani homes
            and Oman&apos;s conditions: strong sun, salty air, dust and limited
            water. Pick the one that looks like your space and enquire about the
            whole set in one message.
          </p>

          {/* Season Advice Banner */}
          <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-forest-900/[0.06] px-4 py-1.5 text-[12px] text-forest-900/85 border border-forest-900/10">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-forest-700" />
            <span>
              <strong className="font-semibold text-forest-950">
                Best planting season in Oman: October to March.
              </strong>{" "}
              Planting outside these months? Tell us and we will advise how to
              protect new plants through the summer.
            </span>
          </div>
        </div>

        {/* View Switcher & Tabs Bar */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Quick Select Tabs (Pill Navigation) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full no-scrollbar">
            {sets.map((set, idx) => {
              const isActive = idx === activeIndex && viewMode === "featured";
              return (
                <button
                  key={set.id}
                  onClick={() => {
                    setActiveIndex(idx);
                    setViewMode("featured");
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-forest-900 text-white shadow-md ring-2 ring-forest-700/50"
                      : "bg-white text-forest-900/70 border border-forest-900/10 hover:bg-forest-50 hover:text-forest-950"
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full text-[10px] font-bold ${
                      isActive ? "bg-emerald-400 text-forest-950" : "bg-forest-900/10 text-forest-800"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{set.shortTitle}</span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle & Next/Prev Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-full bg-white p-1 border border-forest-900/10 shadow-sm">
              <button
                onClick={() => setViewMode("featured")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                  viewMode === "featured"
                    ? "bg-forest-800 text-white shadow-xs"
                    : "text-forest-900/60 hover:text-forest-950"
                }`}
                title="Spotlight View"
              >
                <Columns className="h-3.5 w-3.5" />
                <span>Spotlight</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors ${
                  viewMode === "grid"
                    ? "bg-forest-800 text-white shadow-xs"
                    : "text-forest-900/60 hover:text-forest-950"
                }`}
                title="Grid Comparison"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>All 5 Sets</span>
              </button>
            </div>

            {viewMode === "featured" && (
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrev}
                  aria-label="Previous Space"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white border border-forest-900/10 text-forest-800 shadow-sm transition-transform hover:bg-forest-50 active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Space"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white border border-forest-900/10 text-forest-800 shadow-sm transition-transform hover:bg-forest-50 active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 1. FEATURED SPOTLIGHT VIEW (Horizontal 2-Column Split: Compact, Balanced & Elegant) */}
        {viewMode === "featured" ? (
          <div className="mt-5 rounded-3xl bg-white border border-forest-900/10 shadow-lg overflow-hidden transition-all duration-300">
            <div className="grid lg:grid-cols-12 items-stretch">
              {/* Left Column: Visual Media (5 cols) */}
              <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-full lg:col-span-5 bg-forest-950 overflow-hidden group">
                <Image
                  src={currentSet.image}
                  alt={`${currentSet.title} in Oman`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-black/10" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-forest-900/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300 backdrop-blur-md border border-white/15">
                    Set 0{activeIndex + 1} of 05
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90">
                    Oman Acclimatized Curation
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold drop-shadow-md">
                    {currentSet.title}
                  </h3>
                </div>
              </div>

              {/* Right Column: Content, 2-Column Specs & Action (7 cols) */}
              <div className="p-6 sm:p-8 lg:p-9 lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-forest-900/10 pb-4">
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-forest-950">
                        {currentSet.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-forest-900/70">
                        {currentSet.tagline}
                      </p>
                    </div>
                  </div>

                  {/* 5 Plant Specifications in a balanced 2-Column Grid */}
                  <div className="mt-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-forest-600 mb-3">
                      Included Plant &amp; Product Specification
                    </p>
                    <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {currentSet.ticks.map((tick, i) => {
                        const colonIndex = tick.indexOf(":");
                        const hasColon = colonIndex > 0;
                        const plantName = hasColon ? tick.slice(0, colonIndex + 1) : "";
                        const description = hasColon ? tick.slice(colonIndex + 1) : tick;

                        return (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[12.5px] leading-snug text-forest-900/80"
                          >
                            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-800">
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            <div>
                              {hasColon ? (
                                <>
                                  <strong className="font-semibold text-forest-950">
                                    {plantName}
                                  </strong>
                                  {description}
                                </>
                              ) : (
                                tick
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Good to Know Box */}
                  <div className="mt-5 rounded-2xl bg-forest-50 p-3.5 border border-forest-900/10 text-[12px] leading-relaxed text-forest-900/85">
                    <span className="font-bold text-forest-950">Good to know: </span>
                    {currentSet.goodToKnow}
                  </div>
                </div>

                {/* Bottom Actions Bar */}
                <div className="mt-6 pt-5 border-t border-forest-900/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/contact?subject=${encodeURIComponent(
                        `Enquiry: ${currentSet.title}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
                    >
                      Enquire About This Set
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href={`https://wa.me/96899330117?text=${encodeURIComponent(
                        `Hello Wadi Al Lawami team, I am interested in enquiring about ${currentSet.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-forest-900/20 bg-forest-50 px-4 py-2.5 text-[13px] font-semibold text-forest-900 transition-colors hover:bg-forest-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-forest-700" />
                      WhatsApp Inquiry
                    </a>
                  </div>

                  <p className="text-[11.5px] text-forest-900/55 font-medium">
                    Available for both villa pickup &amp; delivery
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Preview Thumbnail Strip (Direct Visual Selector) */}
            <div className="bg-forest-950/5 p-4 border-t border-forest-900/10">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {sets.map((set, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={set.id}
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex items-center gap-2.5 rounded-xl p-2 text-left transition-all ${
                        isActive
                          ? "bg-white shadow-md ring-2 ring-forest-700 border-transparent"
                          : "bg-white/60 hover:bg-white border border-forest-900/10"
                      }`}
                    >
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-forest-900">
                        <Image
                          src={set.image}
                          alt={set.title}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-forest-600">
                          Set 0{idx + 1}
                        </p>
                        <p
                          className={`truncate text-[12px] font-semibold ${
                            isActive ? "text-forest-950 font-bold" : "text-forest-900/70"
                          }`}
                        >
                          {set.shortTitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* 2. GRID COMPARISON VIEW (Spacious 2/3 Column Grid with Room to Breathe) */
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sets.map((set, idx) => (
              <div
                key={set.id}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-forest-900/10 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-950">
                  <Image
                    src={set.image}
                    alt={`${set.title} in Oman`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-forest-900/90 px-3 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur-md border border-white/10">
                    Set 0{idx + 1}
                  </span>
                  <h3 className="absolute bottom-3 left-3 right-3 font-display text-lg font-bold text-white drop-shadow-md">
                    {set.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[12.5px] leading-relaxed text-forest-900/70">
                      {set.tagline}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-forest-900/10 pt-3">
                      {set.ticks.map((tick, i) => {
                        const colonIndex = tick.indexOf(":");
                        const hasColon = colonIndex > 0;
                        const plantName = hasColon ? tick.slice(0, colonIndex + 1) : "";
                        const description = hasColon ? tick.slice(colonIndex + 1) : tick;

                        return (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-[12px] leading-snug text-forest-900/80"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                              strokeWidth={2.5}
                            />
                            <span>
                              {hasColon ? (
                                <>
                                  <strong className="font-semibold text-forest-950">
                                    {plantName}
                                  </strong>
                                  {description}
                                </>
                              ) : (
                                tick
                              )}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 rounded-xl bg-forest-50 p-2.5 text-[11px] leading-relaxed text-forest-900/80 border border-forest-900/10">
                      <span className="font-bold text-forest-950">Good to know: </span>
                      {set.goodToKnow}
                    </div>
                  </div>

                  <Link
                    href={`/contact?subject=${encodeURIComponent(
                      `Enquiry: ${set.title}`
                    )}`}
                    className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-forest-700 px-4 py-2.5 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-forest-800 hover:scale-[1.02] active:scale-95"
                  >
                    Enquire About This Set
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
