"use client";

import Image from "next/image";
import { ArrowRight, Container, ShieldCheck } from "lucide-react";

export default function ContainerProgram() {
  const handleContainerEnquiry = () => {
    window.location.hash = "quote";
    const selectEl = document.getElementById("project-type-select") as HTMLSelectElement | null;
    if (selectEl) {
      for (let i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].text.toLowerCase().includes("container") || selectEl.options[i].text.toLowerCase().includes("wholesale")) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    }
    const detailsEl = document.getElementById("project-details-input") as HTMLTextAreaElement | null;
    if (detailsEl && !detailsEl.value.includes("Container & Bulk Import")) {
      detailsEl.value = `[Request: Container & Bulk Import Program]\n` + detailsEl.value;
      detailsEl.focus();
    }
  };

  return (
    <section className="relative overflow-hidden bg-forest-950 py-16 md:py-22">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/category_soil.webp"
          alt="Container-scale soil and horticultural import, Wadi Al Lawami"
          fill
          sizes="100vw"
          className="object-cover object-center transform scale-105 opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/90 to-forest-950/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-black/30" />
      </div>

      <div className="container-page relative z-10 flex flex-col items-start gap-5 py-4 max-w-2xl reveal-on-scroll">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30">
          <Container className="h-3.5 w-3.5" />
          Container &amp; Bulk Import Program
        </div>

        <h2 className="font-display text-[28px] font-medium leading-tight text-white sm:text-[34px] md:text-[38px]">
          Order by the Container. Price Like It.
        </h2>

        <p className="text-[15px] leading-relaxed text-cream-100/90">
          For developments that need growing media by the truckload, not the bag, we offer full container-load import pricing on soil blends and specialist growing media, sourced through our own international supply relationships. Talk to us about locking in a container-scale order for your next phase.
        </p>

        <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-emerald-300">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Direct Port Clearance
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Custom Blend Formulation
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Full Container-Load Pricing
          </span>
        </div>

        <div className="pt-3">
          <a
            href="#quote"
            onClick={handleContainerEnquiry}
            className="inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
          >
            Enquire About Container Pricing
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
