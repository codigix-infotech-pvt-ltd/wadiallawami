"use client";

import Image from "next/image";
import { ArrowRight, FileSignature, Sparkles } from "lucide-react";

export default function AnnualAgreement() {
  const handleAgreementEnquiry = () => {
    window.location.hash = "quote";
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl && !detailsEl.value.includes("Annual Supply Agreement")) {
      detailsEl.value = `[Request: Annual Supply Agreement / Ongoing Green Space Management]\n` + detailsEl.value;
      detailsEl.focus();
    }
  };

  return (
    <section className="bg-cream-100 pb-16 md:pb-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest-950 p-8 sm:p-10 md:p-12 border border-white/15 shadow-xl reveal-on-scroll">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/images/about_heritage_nursery.webp"
              alt="Horticultural nursery facility in Oman"
              fill
              sizes="100vw"
              className="object-cover object-center opacity-25 transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/98 via-forest-950/90 to-forest-950/70" />
          </div>

          <div className="relative z-10 grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-emerald-300 border border-white/15 shadow-inner">
              <FileSignature className="h-6 w-6" strokeWidth={1.75} />
            </span>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-forest-800/80 px-3 py-0.5 text-[11px] font-bold text-cream-100 border border-white/15 mb-2">
                <Sparkles className="h-3 w-3 text-emerald-300" />
                For Ongoing Green Space Management
              </div>
              <h2 className="font-display text-xl sm:text-2xl md:text-[26px] font-bold text-white">
                One Agreement. A Full Year of Supply.
              </h2>
              <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-cream-200/80">
                For hotels, municipalities and estates managing green space year-round, an annual supply agreement locks in pricing, guarantees priority stock, and gives you one point of contact for replacement planting and seasonal maintenance, no repeat quoting required.
              </p>
            </div>

            <a
              href="#quote"
              onClick={handleAgreementEnquiry}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-forest-950 transition-all duration-200 hover:bg-cream-100 hover:scale-[1.03] active:scale-95 shadow-md"
            >
              Ask About an Annual Agreement
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
