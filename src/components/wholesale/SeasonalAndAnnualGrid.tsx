"use client";

import Image from "next/image";
import { ArrowRight, CalendarClock, FileSignature, Sparkles } from "lucide-react";

export default function SeasonalAndAnnualGrid() {
  const handlePreBook = () => {
    window.location.hash = "quote";
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl && !detailsEl.value.includes("Seasonal Pre-Booking")) {
      detailsEl.value = `[Request: Seasonal Pre-Booking (Oct–Mar)]\n` + detailsEl.value;
      detailsEl.focus();
    }
  };

  const handleAgreementEnquiry = () => {
    window.location.hash = "quote";
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl && !detailsEl.value.includes("Annual Supply Agreement")) {
      detailsEl.value = `[Request: Annual Supply Agreement / Ongoing Green Space Management]\n` + detailsEl.value;
      detailsEl.focus();
    }
  };

  return (
    <section className="bg-cream-100 py-16 md:py-20">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Seasonal Pre-Booking */}
          <div className="relative overflow-hidden rounded-3xl bg-forest-900 p-7 sm:p-9 md:p-10 border border-forest-900/15 shadow-xl reveal-on-scroll flex flex-col justify-between group">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/nursery_greenhouse.webp"
                alt="Seasonal plant propagation at Wadi Al Lawami nursery in Oman"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-30 transform scale-105 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/98 via-forest-900/85 to-forest-950/60" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
                  <Sparkles className="h-3 w-3" />
                  Plan Ahead, Plant on Time
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 shadow-inner">
                  <CalendarClock className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl md:text-[24px] font-bold text-white leading-snug">
                Book Your Season&apos;s Supply Before It Starts.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-cream-100/85">
                Oman&apos;s planting season runs roughly October to March. Projects that confirm their supply requirements ahead of the season get priority stock allocation, confirmed specimen availability, and better terms than a last-minute order.
              </p>
            </div>

            <div className="relative z-10 mt-7 pt-4 border-t border-white/10">
              <a
                href="#quote"
                onClick={handlePreBook}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-forest-950 shadow-lg shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.02] active:scale-95"
              >
                Pre-Book Your Season
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Annual Supply Agreement */}
          <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-7 sm:p-9 md:p-10 border border-white/15 shadow-xl reveal-on-scroll delay-100 flex flex-col justify-between group">
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src="/images/nursery_conditioning_clean.jpg"
                alt="Horticultural nursery facility in Oman"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center opacity-25 transform scale-105 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/98 via-forest-950/90 to-forest-950/70" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/90 px-3 py-1 text-[11px] font-bold text-cream-100 border border-white/20">
                  <Sparkles className="h-3 w-3 text-emerald-300" />
                  For Ongoing Green Space Management
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald-300 border border-white/15 shadow-inner">
                  <FileSignature className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl md:text-[24px] font-bold text-white leading-snug">
                One Agreement. A Full Year of Supply.
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-cream-200/85">
                For hotels, municipalities and estates managing green space year-round, an annual supply agreement locks in pricing, guarantees priority stock, and gives you one point of contact for replacement planting and seasonal maintenance, no repeat quoting required.
              </p>
            </div>

            <div className="relative z-10 mt-7 pt-4 border-t border-white/10">
              <a
                href="#quote"
                onClick={handleAgreementEnquiry}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-forest-950 shadow-md transition-all duration-200 hover:bg-cream-100 hover:scale-[1.02] active:scale-95"
              >
                Ask About an Annual Agreement
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
