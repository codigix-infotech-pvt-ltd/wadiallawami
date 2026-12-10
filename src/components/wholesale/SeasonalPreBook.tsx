"use client";

import Image from "next/image";
import { ArrowRight, CalendarClock, Sparkles } from "lucide-react";

export default function SeasonalPreBook() {
  const handlePreBook = () => {
    window.location.hash = "quote";
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl && !detailsEl.value.includes("Seasonal Pre-Booking")) {
      detailsEl.value = `[Request: Seasonal Pre-Booking (Oct–Mar)]\n` + detailsEl.value;
      detailsEl.focus();
    }
  };

  return (
    <section className="bg-cream-100 py-16 md:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest-900 p-8 sm:p-10 md:p-12 border border-forest-900/10 shadow-xl reveal-on-scroll">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/nursery_greenhouse.webp"
              alt="Seasonal plant propagation at Wadi Al Lawami nursery in Oman"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-30 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/85 to-forest-950/60" />
          </div>

          <div className="relative z-10 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-inner">
              <CalendarClock className="h-6 w-6" strokeWidth={1.75} />
            </span>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/30 mb-2">
                <Sparkles className="h-3 w-3" />
                Plan Ahead, Plant on Time
              </div>
              <h2 className="font-display text-xl sm:text-2xl md:text-[26px] font-bold text-white">
                Book Your Season&apos;s Supply Before It Starts.
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-cream-100/80">
                Oman&apos;s planting season runs roughly October to March. Projects that confirm their supply requirements ahead of the season get priority stock allocation, confirmed specimen availability, and better terms than a last-minute order.
              </p>
            </div>

            <a
              href="#quote"
              onClick={handlePreBook}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
            >
              Pre-Book Your Season
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
