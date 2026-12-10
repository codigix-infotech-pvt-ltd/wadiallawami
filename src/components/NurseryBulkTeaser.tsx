import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building } from "lucide-react";

export default function NurseryBulkTeaser() {
  return (
    <section className="relative overflow-hidden bg-forest-950 py-16 md:py-20">
      {/* Background Project Photography */}
      <div className="absolute inset-0">
        <Image
          src="/images/project_luxury_resort.webp"
          alt="Commercial nursery project supply by Wadi Al Lawami, Oman"
          fill
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/96 via-forest-950/85 to-forest-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-black/40" />
      </div>

      <div className="container-page relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full bg-forest-800/80 px-3.5 py-1 backdrop-blur-md border border-white/20 mb-3 shadow-sm">
            <Building className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream-100">
              FOR LANDSCAPERS &amp; PROJECTS
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-[34px] leading-tight">
            Sourcing Plants at Volume for a Project?
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-cream-100/90">
            We supply landscapers, contractors and hospitality projects with plant stock at volume, with dedicated project support from enquiry to delivery.
          </p>
        </div>

        <div className="reveal-on-scroll delay-100 shrink-0">
          <Link
            href="/wholesale"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-forest-950 shadow-xl shadow-emerald-950/40 transition-all duration-200 hover:bg-emerald-400 hover:scale-[1.03] active:scale-95"
          >
            Wholesale &amp; Project Supply
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
