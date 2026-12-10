"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  UserCheck,
  Calendar,
  Globe2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Columns,
  Layers,
  Play,
  Pause,
  RotateCw,
} from "lucide-react";

interface Leader {
  id: string;
  name: string;
  shortName: string;
  role: string;
  origin: string;
  tenure: string;
  focus: string;
  image: string;
  bioParagraphs: string[];
}

const leaders: Leader[] = [
  {
    id: "tanaji",
    name: "Tanaji Awalekar",
    shortName: "Tanaji Awalekar",
    role: "Chairman cum Managing Director",
    origin: "Maharashtra, India",
    tenure: "In Oman Since 1980s",
    focus: "Founding Vision & Agricultural Mastery",
    image: "/images/team/tanaji-awalekar.png",
    bioParagraphs: [
      "Tanaji Awalekar is the founder of Wadi Al Lawami International LLC. Originally from Maharashtra, India, he relocated to the Sultanate of Oman in the 1980s, drawn by the opportunity to build a career in agriculture and land management. Coming from a family with deep roots in agriculture, with interests spanning vineyards, cotton fields, sugarcane and onion farming, he brought a genuine, hands-on understanding of cultivation to his new venture in Oman.",
      "He went on to establish his own firm, trading as Al Siyabi Trading & Contracting, focused on farm management and crop cultivation. Through hard work and close attention to the land, that early venture grew steadily, expanding in 2005 into a dedicated garden centre business under the name Nile River Golden Garden, and laying the groundwork for what would become Wadi Al Lawami International LLC in 2012.",
      "Today, with close to four decades of experience in Omani agriculture and horticulture, Tanaji continues to guide the company's direction, built on a foundation of genuine, first-hand farming knowledge.",
    ],
  },
  {
    id: "sudheer",
    name: "Sudheer Nair",
    shortName: "Sudheer Nair",
    role: "Export and Foreign Affairs",
    origin: "Kerala, India",
    tenure: "In Oman Since 1993",
    focus: "Global Supplier Networks & Cross-Border Trade",
    image: "/images/team/sudheer-nair.jpeg",
    bioParagraphs: [
      "Sudheer Nair leads Export and Foreign Affairs at Wadi Al Lawami International LLC. Originally from Kerala, India, he began his career after relocating to Kolkata in 1986, joining a group of manufacturing companies specialising in mining and material handling equipment, where he completed a Diploma in Business Management from a leading institution in Madras.",
      "He was subsequently promoted to Manager at one of the group's companies, engaged in the manufacture of cranes, haulers and other heavy material handling equipment, giving him an early grounding in industrial operations and supply management. In 1993, he joined a well-established agriculture company in Oman, where he spent over a decade, rising to Manager for Purchases & Sales by the time he left in 2007.",
      "That combination, a strong grounding in industrial business management and more than a decade of hands-on experience in Omani agricultural trade, made him a natural partner for Tanaji Awalekar in establishing Wadi Al Lawami International LLC. Today, he oversees the company's export relationships and international supplier partnerships, drawing on decades of cross-border trade experience.",
    ],
  },
  {
    id: "baburao",
    name: "Baburao Patil",
    shortName: "Baburao Patil",
    role: "Director - Client Service or Sales",
    origin: "Maharashtra, India",
    tenure: "With Group Since 2002",
    focus: "Oman Operations & Nursery Quality Assurance",
    image: "/images/team/baburao-patil.png",
    bioParagraphs: [
      "Baburao Patangrao Patil heads Wadi Al Lawami's operations across the Oman region. A native of Maharashtra, India, and a member of the founding family, he completed his education in Mumbai before joining the company in 2002, bringing over two decades of continuous, hands-on involvement in the business.",
      "Having grown up alongside the company's expansion, from its early nursery and garden centre operations through to its establishment as Wadi Al Lawami International LLC, Baburao brings a rare depth of institutional knowledge to his role. He is responsible for the day-to-day management of operations across Oman, ensuring the standards of quality and service the company was built on continue to be met at every level, from nursery stock to customer delivery.",
    ],
  },
  {
    id: "ahmed",
    name: "Ahmed Said Sulaiman Said Al Siyabi",
    shortName: "Ahmed Al Siyabi",
    role: "Director Administration and PRO",
    origin: "Oman",
    tenure: "With Group Since Inception",
    focus: "Government Relations, Permitting & Legal Affairs",
    image: "/images/team/ahmed-al-siyabi.jpeg",
    bioParagraphs: [
      "Ahmed Said Sulaiman Said Al Siyabi is Director Administration and Public Relations Officer (PRO) of Wadi Al Lawami International LLC. He has been with the company since it was established, and today he leads its administration: licences and registrations, labour and immigration files, municipal approvals and the company's dealings with government offices across Oman.",
      "As PRO, he is the company's direct link to the ministries and public bodies it works with. As Director Administration, he makes sure the paperwork behind every new site, contract and renewal is complete and on time. After more than a decade in the role, he knows how each process works and who to speak to, which lets the rest of the team concentrate on growing plants and serving customers.",
    ],
  },
  {
    id: "kunal",
    name: "Kunal Tanaji Awalekar",
    shortName: "Kunal Awalekar",
    role: "Director Operations and Planning",
    origin: "Maharashtra, India",
    tenure: "Executive Leadership",
    focus: "International Logistics & Indian Agribusiness Expansion",
    image: "/images/team/kunal-awalekar.png",
    bioParagraphs: [
      "Kunal Tanaji Awalekar is Director Operations and Planning at Wadi Al Lawami. He is responsible for how the group's business runs from end to end: sourcing from its network of European and Asian suppliers, import and shipping schedules, stock planning across its five locations in Oman, and the supply that keeps nurseries, garden centres and project customers stocked.",
      "Trained in international agribusiness and trade, he brings a specialist's view of how agricultural products cross borders: costing, logistics, documentation and market demand. He holds a Bachelor's degree in International Agribusiness and Trade from Van Hall Larenstein University of Applied Sciences in the Netherlands, a university focused on agriculture and horticulture, and is an alumnus of the College of Agriculture, Baramati.",
      "Kunal also leads planning for Ravenia International LLP, the group's sister company in India, established in 2025. His own background in Indian agribusiness, including organic manure distribution in Maharashtra, gives him first-hand knowledge of how growers and distributors in India buy. In both countries his focus is the same: reliable supply, controlled costs and a business built to grow. For international suppliers and large project customers, he is the point of contact for planning, volumes and delivery schedules.",
    ],
  },
];

const AUTO_PLAY_INTERVAL = 6000; // 6 seconds per card

export default function Leadership() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"featured" | "all">("featured");
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const currentLeader = leaders[activeIndex];

  // Auto-play timer: cycles through leaders one by one
  useEffect(() => {
    if (viewMode !== "featured" || !isPlaying || isHovered) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === leaders.length - 1 ? 0 : prev + 1));
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [viewMode, isPlaying, isHovered, activeIndex]);

  // Keep active tab visible on mobile overflow without scrolling the whole page/window
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const container = tabsContainerRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (container && activeTab) {
      if (container.scrollWidth > container.clientWidth) {
        const targetLeft =
          activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;
        container.scrollTo({
          left: targetLeft,
          behavior: "smooth",
        });
      }
    }
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? leaders.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === leaders.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="leadership"
      className="relative overflow-hidden bg-cream-50 py-16 md:py-24 border-y border-forest-900/10"
    >
      <div className="container-page relative z-10">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-900/[0.07] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-forest-800 border border-forest-900/10 shadow-sm">
            <UserCheck className="h-3.5 w-3.5 text-emerald-700" />
            <span>Meet Our Team</span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-forest-950 sm:text-4xl md:text-[42px] leading-[1.15]">
            Leadership Team
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-forest-900/70 max-w-2xl mx-auto">
            Combining multi-generational horticultural expertise, international trade logistics, and decades of dedicated service across the Sultanate of Oman.
          </p>

          {/* Quick Tabs / View Mode Selector */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex rounded-full bg-white p-1 border border-forest-900/10 shadow-xs">
              <button
                onClick={() => setViewMode("featured")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                  viewMode === "featured"
                    ? "bg-forest-800 text-white shadow-xs"
                    : "text-forest-900/60 hover:text-forest-950"
                }`}
              >
                <Columns className="h-3.5 w-3.5" />
                <span>Featured Showcase (Auto-Play)</span>
              </button>
              <button
                onClick={() => setViewMode("all")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                  viewMode === "all"
                    ? "bg-forest-800 text-white shadow-xs"
                    : "text-forest-900/60 hover:text-forest-950"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>All 5 Profiles</span>
              </button>
            </div>
          </div>
        </div>

        {/* 1. FEATURED VIEW: Left Side Proper Photo & Right Side Info */}
        {viewMode === "featured" ? (
          <div className="mt-8 max-w-5xl mx-auto">
            {/* Quick Leader Switcher Tabs */}
            <div
              ref={tabsContainerRef}
              className="flex items-center justify-center gap-2 overflow-x-auto pb-3 no-scrollbar px-2"
            >
              {leaders.map((leader, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={leader.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-2.5 rounded-full pl-1.5 pr-4 py-1.5 text-[12.5px] font-medium transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-forest-900 text-white shadow-md ring-2 ring-forest-700/60 scale-[1.02]"
                        : "bg-white text-forest-900/75 border border-forest-900/10 hover:bg-forest-50 hover:text-forest-950"
                    }`}
                  >
                    <div className="relative h-7 w-7 rounded-full overflow-hidden bg-forest-800 shrink-0 border border-white/20">
                      <Image
                        src={leader.image}
                        alt={leader.shortName}
                        fill
                        sizes="28px"
                        className="object-cover object-top"
                      />
                    </div>
                    <span>{leader.shortName}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Main Showcase Card: Left Side Photo & Right Side Info */}
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="mt-4 rounded-3xl bg-white border border-forest-900/10 shadow-xl overflow-hidden transition-all duration-300 relative group/card"
            >
              {/* Top Auto-Rotation Progress Bar */}
              <div className="relative h-1 w-full bg-forest-900/10 overflow-hidden">
                {isPlaying && !isHovered ? (
                  <div
                    key={activeIndex}
                    className="h-full bg-gradient-to-r from-emerald-600 via-forest-700 to-emerald-500 animate-progress-fill"
                    style={{ animationDuration: `${AUTO_PLAY_INTERVAL}ms` }}
                  />
                ) : (
                  <div
                    className={`h-full ${
                      isHovered ? "bg-amber-500/70" : "bg-emerald-600/30"
                    } w-full transition-all duration-300`}
                  />
                )}
              </div>

              <div key={currentLeader.id} className="flex flex-col md:flex-row items-stretch transition-opacity duration-300">
                {/* LEFT SIDE: PROPER PHOTO */}
                <div className="relative w-full md:w-[340px] lg:w-[380px] shrink-0 min-h-[380px] md:min-h-[480px] bg-forest-950 overflow-hidden group">
                  <Image
                    src={currentLeader.image}
                    alt={currentLeader.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/15 to-transparent" />

                  {/* Top Badge: Executive Status */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-900/90 px-3 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-md border border-white/20 shadow-md">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      Executive Leadership
                    </span>
                  </div>

                  {/* Bottom Overlay on Photo */}
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      {currentLeader.tenure}
                    </p>
                    <h3 className="font-display text-xl font-bold drop-shadow-md text-white">
                      {currentLeader.name}
                    </h3>
                  </div>
                </div>

                {/* RIGHT SIDE: LEADER INFO & BIO */}
                <div className="flex-1 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                  <div>
                    {/* Top Role & Name */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-forest-900/10 pb-4">
                      <div>
                        <span className="inline-block rounded-full bg-emerald-100/90 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-900 mb-1.5">
                          {currentLeader.role}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-forest-950 leading-tight">
                          {currentLeader.name}
                        </h3>
                        <p className="text-[12.5px] font-semibold text-forest-700 mt-1">
                          {currentLeader.focus}
                        </p>
                      </div>

                      {/* Controls: Auto-Play Indicator + Play/Pause + Arrow Nav */}
                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                        {/* Auto-Play Toggle Badge */}
                        <button
                          onClick={() => setIsPlaying(!isPlaying)}
                          type="button"
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border border-forest-900/10 bg-forest-50/80 text-forest-800 hover:bg-forest-100 transition-colors cursor-pointer"
                          title={
                            isPlaying
                              ? isHovered
                                ? "Auto-play paused on hover (move cursor away to resume)"
                                : "Click to pause auto-rotation"
                              : "Click to start auto-rotation"
                          }
                        >
                          <span
                            className={`h-2 w-2 rounded-full transition-all ${
                              isPlaying && !isHovered
                                ? "bg-emerald-500 animate-pulse"
                                : isHovered
                                ? "bg-amber-500"
                                : "bg-forest-400"
                            }`}
                          />
                          <span className="hidden sm:inline">
                            {isPlaying && !isHovered
                              ? "Auto-Playing"
                              : isHovered
                              ? "Paused (Hover)"
                              : "Paused"}
                          </span>
                          {isPlaying && !isHovered ? (
                            <Pause className="h-3 w-3 text-forest-700 ml-0.5" />
                          ) : (
                            <Play className="h-3 w-3 text-emerald-700 ml-0.5" />
                          )}
                        </button>

                        {/* Arrow Nav Buttons */}
                        <button
                          onClick={handlePrev}
                          aria-label="Previous Leader"
                          className="grid h-8 w-8 place-items-center rounded-full bg-forest-50 border border-forest-900/10 text-forest-800 shadow-xs transition-all hover:bg-forest-100 active:scale-95 cursor-pointer"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="text-[11.5px] font-bold text-forest-900/70 px-1 font-mono">
                          0{activeIndex + 1} / 0{leaders.length}
                        </span>
                        <button
                          onClick={handleNext}
                          aria-label="Next Leader"
                          className="grid h-8 w-8 place-items-center rounded-full bg-forest-50 border border-forest-900/10 text-forest-800 shadow-xs transition-all hover:bg-forest-100 active:scale-95 cursor-pointer"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>


                    {/* Metadata Tags */}
                    <div className="flex flex-wrap items-center gap-2 pt-3 pb-2">
                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50/80 px-2.5 py-1 text-[11.5px] font-medium text-forest-900/75 border border-forest-900/5">
                        <Globe2 className="h-3.5 w-3.5 text-forest-700" />
                        <span>Origin: {currentLeader.origin}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50/80 px-2.5 py-1 text-[11.5px] font-medium text-forest-900/75 border border-forest-900/5">
                        <Calendar className="h-3.5 w-3.5 text-forest-700" />
                        <span>Tenure: {currentLeader.tenure}</span>
                      </div>
                    </div>

                    {/* Bio Paragraphs */}
                    <div className="mt-4 space-y-3.5">
                      {currentLeader.bioParagraphs.map((para, i) => (
                        <p
                          key={i}
                          className={`text-[14px] leading-relaxed ${
                            i === 0
                              ? "text-forest-950 font-medium border-l-2 border-emerald-600 pl-3.5 bg-forest-50/40 py-1.5 rounded-r-lg"
                              : "text-forest-900/80 pl-1"
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Navigation Ribbon */}
                  <div className="mt-6 pt-4 border-t border-forest-900/10 flex items-center justify-between text-[12px] text-forest-900/60">
                    <button
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 font-semibold text-forest-800 hover:text-emerald-700 transition-colors"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Previous: {leaders[(activeIndex === 0 ? leaders.length - 1 : activeIndex - 1)].shortName}</span>
                    </button>
                    <button
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 font-semibold text-forest-800 hover:text-emerald-700 transition-colors"
                    >
                      <span>Next: {leaders[(activeIndex === leaders.length - 1 ? 0 : activeIndex + 1)].shortName}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 2. ALL PROFILES VIEW: Each Leader with Left Side Photo & Right Side Info */
          <div className="mt-10 space-y-8 max-w-5xl mx-auto">
            {leaders.map((leader) => (
              <div
                key={leader.id}
                className="group rounded-3xl bg-white border border-forest-900/10 shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-forest-700/30"
              >
                <div className="flex flex-col md:flex-row items-stretch">
                  {/* LEFT SIDE: PROPER PHOTO */}
                  <div className="relative w-full md:w-[280px] lg:w-[320px] shrink-0 min-h-[320px] md:min-h-[380px] bg-forest-950 overflow-hidden">
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                        {leader.tenure}
                      </p>
                      <h4 className="font-display text-lg font-bold text-white drop-shadow-md">
                        {leader.name}
                      </h4>
                    </div>
                  </div>

                  {/* RIGHT SIDE: LEADER INFO */}
                  <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="border-b border-forest-900/10 pb-3">
                        <span className="inline-block rounded-full bg-emerald-100/90 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-emerald-900 mb-1">
                          {leader.role}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-forest-950">
                          {leader.name}
                        </h3>
                        <p className="text-[12px] font-semibold text-forest-700 mt-0.5">
                          {leader.focus}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2.5 pb-2">
                        <div className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50/80 px-2.5 py-1 text-[11.5px] font-medium text-forest-900/75 border border-forest-900/5">
                          <Globe2 className="h-3.5 w-3.5 text-forest-700" />
                          <span>Origin: {leader.origin}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50/80 px-2.5 py-1 text-[11.5px] font-medium text-forest-900/75 border border-forest-900/5">
                          <Calendar className="h-3.5 w-3.5 text-forest-700" />
                          <span>Tenure: {leader.tenure}</span>
                        </div>
                      </div>

                      <div className="mt-3.5 space-y-3">
                        {leader.bioParagraphs.map((para, i) => (
                          <p
                            key={i}
                            className={`text-[13.5px] leading-relaxed ${
                              i === 0
                                ? "text-forest-950 font-medium border-l-2 border-emerald-600 pl-3 bg-forest-50/30 py-1"
                                : "text-forest-900/80"
                            }`}
                          >
                            {para}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
