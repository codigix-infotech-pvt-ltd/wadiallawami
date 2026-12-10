"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { suppliers } from "@/lib/suppliers";

export default function PartnerLogoBanner() {
  // Double list for 100% seamless infinite loop
  const marqueeSuppliers = [...suppliers, ...suppliers];

  return (
    <div className="relative z-30 -mt-8 sm:-mt-10 md:-mt-12 pb-4">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/95 backdrop-blur-xl border border-forest-950/10 p-4 sm:p-5 md:p-6 shadow-2xl shadow-forest-950/15 ring-1 ring-black/[0.04]">
          {/* Top Info Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-forest-900/8 pb-3.5 mb-3.5 px-2">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
              </span>
              <p className="text-[11.5px] sm:text-xs font-bold uppercase tracking-[0.18em] text-forest-900">
                Official Global Brand Partners &amp; Direct Importers
              </p>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold text-forest-900/60">
              <span className="hidden md:inline">
                Netherlands · Germany · Denmark · Spain · Italy · UK · India · France
              </span>
              <Link
                href="/wholesale#clients"
                className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
              >
                <span>View All 21+ Brands</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Continuous Infinite Marquee Track */}
          <div className="relative overflow-hidden py-1">
            {/* Left & Right Gradient Fade Masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 bg-gradient-to-r from-white via-white/80 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 bg-gradient-to-l from-white via-white/80 to-transparent" />

            {/* Marquee Animation Row */}
            <div className="animate-marquee-continuous flex items-center gap-4 sm:gap-6">
              {marqueeSuppliers.map((supplier, idx) => (
                <div
                  key={`${supplier.name}-${idx}`}
                  className="group relative flex h-16 sm:h-20 w-36 sm:w-44 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#FAF8F3] px-4 py-2 border border-forest-900/5 transition-all duration-300 hover:bg-white hover:border-emerald-600/30 hover:shadow-md hover:scale-105"
                  title={`${supplier.name} (${supplier.country}) - ${supplier.category}`}
                >
                  <div className="relative h-10 sm:h-12 w-full flex items-center justify-center">
                    <Image
                      src={supplier.logo}
                      alt={`${supplier.name} logo`}
                      fill
                      sizes="160px"
                      className="object-contain filter grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
